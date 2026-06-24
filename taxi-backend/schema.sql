--
-- PostgreSQL database dump
--

\restrict cOPlhgyz5l7TXLp6O5VxfVMpdnfvnisLI80fehXb0ChhbEKnqpNbXyoCygvlRG9

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: calculate_waiting_fine_trigger(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.calculate_waiting_fine_trigger() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
DECLARE
    waiting_minutes INT;
    extra_minutes INT;
    fine_amount DECIMAL(10, 2) := 0.00;
BEGIN
    IF (NEW.started_at IS NOT NULL AND (OLD.started_at IS NULL OR NEW.started_at IS DISTINCT FROM OLD.started_at)) 
        AND NEW.arrived_at IS NOT NULL THEN
        
        -- Считаем разницу в минутах
        waiting_minutes := TRUNC(EXTRACT(EPOCH FROM (NEW.started_at - NEW.arrived_at)) / 60);

        -- Если простой больше 3 минут, начисляем штраф
        IF waiting_minutes > 3 THEN
            extra_minutes := waiting_minutes - 3;
            fine_amount := extra_minutes * 10.00;
        END IF;

        NEW.waiting_fine := fine_amount;
        NEW.final_price := NEW.base_price + fine_amount;
    END IF;

    RETURN NEW;
END;
$$;


ALTER FUNCTION public.calculate_waiting_fine_trigger() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: bank_card; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bank_card (
    id_bank_card integer NOT NULL,
    bank_card_number character varying(16) NOT NULL,
    id_client integer
);


ALTER TABLE public.bank_card OWNER TO postgres;

--
-- Name: bank_card_id_bank_card_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bank_card_id_bank_card_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bank_card_id_bank_card_seq OWNER TO postgres;

--
-- Name: bank_card_id_bank_card_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bank_card_id_bank_card_seq OWNED BY public.bank_card.id_bank_card;


--
-- Name: car; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.car (
    id_car integer NOT NULL,
    color character varying NOT NULL,
    license_plate character varying NOT NULL,
    car_status character varying NOT NULL,
    id_driver integer,
    id_car_type integer
);


ALTER TABLE public.car OWNER TO postgres;

--
-- Name: car_id_car_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.car_id_car_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.car_id_car_seq OWNER TO postgres;

--
-- Name: car_id_car_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.car_id_car_seq OWNED BY public.car.id_car;


--
-- Name: car_type; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.car_type (
    id_car_type integer NOT NULL,
    mark character varying NOT NULL,
    model character varying NOT NULL,
    year_release integer NOT NULL
);


ALTER TABLE public.car_type OWNER TO postgres;

--
-- Name: car_type_id_car_type_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.car_type_id_car_type_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.car_type_id_car_type_seq OWNER TO postgres;

--
-- Name: car_type_id_car_type_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.car_type_id_car_type_seq OWNED BY public.car_type.id_car_type;


--
-- Name: client; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.client (
    id_client integer NOT NULL,
    pay_method character varying NOT NULL,
    id_user integer,
    rating numeric(3,2) DEFAULT '5'::numeric NOT NULL
);


ALTER TABLE public.client OWNER TO postgres;

--
-- Name: client_id_client_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.client_id_client_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.client_id_client_seq OWNER TO postgres;

--
-- Name: client_id_client_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.client_id_client_seq OWNED BY public.client.id_client;


--
-- Name: client_review; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.client_review (
    id_client_review integer NOT NULL,
    rating integer NOT NULL,
    comment text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    id_order integer
);


ALTER TABLE public.client_review OWNER TO postgres;

--
-- Name: client_review_id_client_review_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.client_review_id_client_review_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.client_review_id_client_review_seq OWNER TO postgres;

--
-- Name: client_review_id_client_review_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.client_review_id_client_review_seq OWNED BY public.client_review.id_client_review;


--
-- Name: dispatcher; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dispatcher (
    id_dispatcher integer NOT NULL,
    id_user integer,
    status character varying NOT NULL
);


ALTER TABLE public.dispatcher OWNER TO postgres;

--
-- Name: dispatcher_id_dispatcher_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.dispatcher_id_dispatcher_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.dispatcher_id_dispatcher_seq OWNER TO postgres;

--
-- Name: dispatcher_id_dispatcher_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.dispatcher_id_dispatcher_seq OWNED BY public.dispatcher.id_dispatcher;


--
-- Name: driver; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.driver (
    id_driver integer NOT NULL,
    rating integer DEFAULT 5 NOT NULL,
    driving_exp character varying NOT NULL,
    driver_status character varying NOT NULL,
    id_user integer
);


ALTER TABLE public.driver OWNER TO postgres;

--
-- Name: driver_id_driver_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.driver_id_driver_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.driver_id_driver_seq OWNER TO postgres;

--
-- Name: driver_id_driver_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.driver_id_driver_seq OWNED BY public.driver.id_driver;


--
-- Name: driver_review; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.driver_review (
    id_driver_review integer NOT NULL,
    rating integer NOT NULL,
    comment text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    id_order integer
);


ALTER TABLE public.driver_review OWNER TO postgres;

--
-- Name: driver_review_id_driver_review_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.driver_review_id_driver_review_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.driver_review_id_driver_review_seq OWNER TO postgres;

--
-- Name: driver_review_id_driver_review_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.driver_review_id_driver_review_seq OWNED BY public.driver_review.id_driver_review;


--
-- Name: geoposition; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.geoposition (
    id_geoposition integer NOT NULL,
    latitude numeric(10,8) NOT NULL,
    longitude numeric(11,8) NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    id_car integer
);


ALTER TABLE public.geoposition OWNER TO postgres;

--
-- Name: geoposition_id_geoposition_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.geoposition_id_geoposition_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.geoposition_id_geoposition_seq OWNER TO postgres;

--
-- Name: geoposition_id_geoposition_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.geoposition_id_geoposition_seq OWNED BY public.geoposition.id_geoposition;


--
-- Name: message; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.message (
    id_message integer NOT NULL,
    id_client integer,
    id_dispatcher integer
);


ALTER TABLE public.message OWNER TO postgres;

--
-- Name: message_id_message_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.message_id_message_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.message_id_message_seq OWNER TO postgres;

--
-- Name: message_id_message_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.message_id_message_seq OWNED BY public.message.id_message;


--
-- Name: migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.migrations (
    id integer NOT NULL,
    "timestamp" bigint NOT NULL,
    name character varying NOT NULL
);


ALTER TABLE public.migrations OWNER TO postgres;

--
-- Name: migrations_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.migrations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.migrations_id_seq OWNER TO postgres;

--
-- Name: migrations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.migrations_id_seq OWNED BY public.migrations.id;


--
-- Name: order; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."order" (
    id_order integer NOT NULL,
    created_by character varying NOT NULL,
    distance numeric(6,2) NOT NULL,
    car_status character varying NOT NULL,
    base_price numeric(10,2) NOT NULL,
    final_price numeric(10,2) NOT NULL,
    waiting_fine numeric(10,2) DEFAULT '0'::numeric NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    completed_at timestamp without time zone,
    departure_point character varying NOT NULL,
    destination_point character varying NOT NULL,
    status character varying NOT NULL,
    id_tariff integer,
    id_client integer,
    id_driver integer,
    arrived_at timestamp without time zone,
    started_at timestamp without time zone
);


ALTER TABLE public."order" OWNER TO postgres;

--
-- Name: order_id_order_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.order_id_order_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.order_id_order_seq OWNER TO postgres;

--
-- Name: order_id_order_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.order_id_order_seq OWNED BY public."order".id_order;


--
-- Name: support_message; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.support_message (
    id_message integer NOT NULL,
    text text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    id_ticket integer,
    is_read boolean DEFAULT false NOT NULL,
    id_user integer
);


ALTER TABLE public.support_message OWNER TO postgres;

--
-- Name: support_message_id_message_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.support_message_id_message_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.support_message_id_message_seq OWNER TO postgres;

--
-- Name: support_message_id_message_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.support_message_id_message_seq OWNED BY public.support_message.id_message;


--
-- Name: support_ticket; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.support_ticket (
    id_ticket integer NOT NULL,
    description character varying(255) CONSTRAINT support_ticket_text_not_null NOT NULL,
    status character varying(50) DEFAULT 'pending'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    id_client integer,
    id_dispatcher integer,
    id_order integer
);


ALTER TABLE public.support_ticket OWNER TO postgres;

--
-- Name: support_ticket_id_ticket_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.support_ticket_id_ticket_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.support_ticket_id_ticket_seq OWNER TO postgres;

--
-- Name: support_ticket_id_ticket_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.support_ticket_id_ticket_seq OWNED BY public.support_ticket.id_ticket;


--
-- Name: tariff; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tariff (
    id_tariff integer NOT NULL,
    fine_coef numeric(6,4) NOT NULL,
    price_coef numeric(6,4) NOT NULL,
    car_class character varying NOT NULL,
    price_per_km numeric(8,3) NOT NULL,
    name character varying NOT NULL
);


ALTER TABLE public.tariff OWNER TO postgres;

--
-- Name: tariff_id_tariff_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tariff_id_tariff_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tariff_id_tariff_seq OWNER TO postgres;

--
-- Name: tariff_id_tariff_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tariff_id_tariff_seq OWNED BY public.tariff.id_tariff;


--
-- Name: transaction_; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.transaction_ (
    id_transaction integer NOT NULL,
    type character varying NOT NULL,
    amount numeric(10,2) NOT NULL,
    description character varying,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    id_wallet integer
);


ALTER TABLE public.transaction_ OWNER TO postgres;

--
-- Name: transaction__id_transaction_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.transaction__id_transaction_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.transaction__id_transaction_seq OWNER TO postgres;

--
-- Name: transaction__id_transaction_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.transaction__id_transaction_seq OWNED BY public.transaction_.id_transaction;


--
-- Name: user; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."user" (
    id_user integer NOT NULL,
    password character varying NOT NULL,
    email character varying NOT NULL,
    phone_number character varying(20) NOT NULL,
    name character varying(100) NOT NULL
);


ALTER TABLE public."user" OWNER TO postgres;

--
-- Name: user_id_user_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.user_id_user_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.user_id_user_seq OWNER TO postgres;

--
-- Name: user_id_user_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.user_id_user_seq OWNED BY public."user".id_user;


--
-- Name: wallet; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.wallet (
    id_wallet integer NOT NULL,
    balance numeric(10,2) DEFAULT '0'::numeric NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    id_driver integer
);


ALTER TABLE public.wallet OWNER TO postgres;

--
-- Name: wallet_id_wallet_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.wallet_id_wallet_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.wallet_id_wallet_seq OWNER TO postgres;

--
-- Name: wallet_id_wallet_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.wallet_id_wallet_seq OWNED BY public.wallet.id_wallet;


--
-- Name: bank_card id_bank_card; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bank_card ALTER COLUMN id_bank_card SET DEFAULT nextval('public.bank_card_id_bank_card_seq'::regclass);


--
-- Name: car id_car; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.car ALTER COLUMN id_car SET DEFAULT nextval('public.car_id_car_seq'::regclass);


--
-- Name: car_type id_car_type; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.car_type ALTER COLUMN id_car_type SET DEFAULT nextval('public.car_type_id_car_type_seq'::regclass);


--
-- Name: client id_client; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client ALTER COLUMN id_client SET DEFAULT nextval('public.client_id_client_seq'::regclass);


--
-- Name: client_review id_client_review; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client_review ALTER COLUMN id_client_review SET DEFAULT nextval('public.client_review_id_client_review_seq'::regclass);


--
-- Name: dispatcher id_dispatcher; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dispatcher ALTER COLUMN id_dispatcher SET DEFAULT nextval('public.dispatcher_id_dispatcher_seq'::regclass);


--
-- Name: driver id_driver; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver ALTER COLUMN id_driver SET DEFAULT nextval('public.driver_id_driver_seq'::regclass);


--
-- Name: driver_review id_driver_review; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver_review ALTER COLUMN id_driver_review SET DEFAULT nextval('public.driver_review_id_driver_review_seq'::regclass);


--
-- Name: geoposition id_geoposition; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geoposition ALTER COLUMN id_geoposition SET DEFAULT nextval('public.geoposition_id_geoposition_seq'::regclass);


--
-- Name: message id_message; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.message ALTER COLUMN id_message SET DEFAULT nextval('public.message_id_message_seq'::regclass);


--
-- Name: migrations id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.migrations ALTER COLUMN id SET DEFAULT nextval('public.migrations_id_seq'::regclass);


--
-- Name: order id_order; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."order" ALTER COLUMN id_order SET DEFAULT nextval('public.order_id_order_seq'::regclass);


--
-- Name: support_message id_message; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_message ALTER COLUMN id_message SET DEFAULT nextval('public.support_message_id_message_seq'::regclass);


--
-- Name: support_ticket id_ticket; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_ticket ALTER COLUMN id_ticket SET DEFAULT nextval('public.support_ticket_id_ticket_seq'::regclass);


--
-- Name: tariff id_tariff; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tariff ALTER COLUMN id_tariff SET DEFAULT nextval('public.tariff_id_tariff_seq'::regclass);


--
-- Name: transaction_ id_transaction; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_ ALTER COLUMN id_transaction SET DEFAULT nextval('public.transaction__id_transaction_seq'::regclass);


--
-- Name: user id_user; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."user" ALTER COLUMN id_user SET DEFAULT nextval('public.user_id_user_seq'::regclass);


--
-- Name: wallet id_wallet; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wallet ALTER COLUMN id_wallet SET DEFAULT nextval('public.wallet_id_wallet_seq'::regclass);


--
-- Name: order PK_0b12b5d083c02c82edcdee13f75; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."order"
    ADD CONSTRAINT "PK_0b12b5d083c02c82edcdee13f75" PRIMARY KEY (id_order);


--
-- Name: message PK_0bd32177fd414164100da928d77; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.message
    ADD CONSTRAINT "PK_0bd32177fd414164100da928d77" PRIMARY KEY (id_message);


--
-- Name: driver_review PK_1da663b9a880ef01a169a72e8b9; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver_review
    ADD CONSTRAINT "PK_1da663b9a880ef01a169a72e8b9" PRIMARY KEY (id_driver_review);


--
-- Name: geoposition PK_20d6d80fe66bc697bca8758571d; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geoposition
    ADD CONSTRAINT "PK_20d6d80fe66bc697bca8758571d" PRIMARY KEY (id_geoposition);


--
-- Name: transaction_ PK_3eae5cb20a274e66f6fefccb79f; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_
    ADD CONSTRAINT "PK_3eae5cb20a274e66f6fefccb79f" PRIMARY KEY (id_transaction);


--
-- Name: bank_card PK_6eb9f0cfd04a30f754c869bd6c8; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bank_card
    ADD CONSTRAINT "PK_6eb9f0cfd04a30f754c869bd6c8" PRIMARY KEY (id_bank_card);


--
-- Name: car_type PK_748209c1917256cdebc92254c36; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.car_type
    ADD CONSTRAINT "PK_748209c1917256cdebc92254c36" PRIMARY KEY (id_car_type);


--
-- Name: client_review PK_7db0a5deeca219494d2db9a00d3; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client_review
    ADD CONSTRAINT "PK_7db0a5deeca219494d2db9a00d3" PRIMARY KEY (id_client_review);


--
-- Name: client PK_83f4571a0e37e3822fff36d6b8a; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client
    ADD CONSTRAINT "PK_83f4571a0e37e3822fff36d6b8a" PRIMARY KEY (id_client);


--
-- Name: migrations PK_8c82d7f526340ab734260ea46be; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.migrations
    ADD CONSTRAINT "PK_8c82d7f526340ab734260ea46be" PRIMARY KEY (id);


--
-- Name: dispatcher PK_90ffd5d5b7b0247b14dcb371550; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dispatcher
    ADD CONSTRAINT "PK_90ffd5d5b7b0247b14dcb371550" PRIMARY KEY (id_dispatcher);


--
-- Name: user PK_9664961c0264d34a3cf82b11700; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."user"
    ADD CONSTRAINT "PK_9664961c0264d34a3cf82b11700" PRIMARY KEY (id_user);


--
-- Name: tariff PK_9beafaa0a6a553be6131be68e50; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tariff
    ADD CONSTRAINT "PK_9beafaa0a6a553be6131be68e50" PRIMARY KEY (id_tariff);


--
-- Name: support_message PK_bdca437df59f80b2117a8965e42; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_message
    ADD CONSTRAINT "PK_bdca437df59f80b2117a8965e42" PRIMARY KEY (id_message);


--
-- Name: driver PK_e0244a284b77a809c3d0b0a2412; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver
    ADD CONSTRAINT "PK_e0244a284b77a809c3d0b0a2412" PRIMARY KEY (id_driver);


--
-- Name: wallet PK_e1faf1a2071e19335595cfbad1e; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wallet
    ADD CONSTRAINT "PK_e1faf1a2071e19335595cfbad1e" PRIMARY KEY (id_wallet);


--
-- Name: car PK_ede50d24e10da9e8e3e762555fd; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.car
    ADD CONSTRAINT "PK_ede50d24e10da9e8e3e762555fd" PRIMARY KEY (id_car);


--
-- Name: support_ticket PK_ef0f9ff15a2cae7bd6116fa76cb; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_ticket
    ADD CONSTRAINT "PK_ef0f9ff15a2cae7bd6116fa76cb" PRIMARY KEY (id_ticket);


--
-- Name: driver_review REL_3130afeef2d7b02ecedd2cfdd0; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver_review
    ADD CONSTRAINT "REL_3130afeef2d7b02ecedd2cfdd0" UNIQUE (id_order);


--
-- Name: wallet REL_80153a312c63fc6bfc7853624c; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wallet
    ADD CONSTRAINT "REL_80153a312c63fc6bfc7853624c" UNIQUE (id_driver);


--
-- Name: client_review REL_b28e9b7517de3068541eb100a5; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client_review
    ADD CONSTRAINT "REL_b28e9b7517de3068541eb100a5" UNIQUE (id_order);


--
-- Name: client REL_b6b7217358a5d4f1bf1f4a331d; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client
    ADD CONSTRAINT "REL_b6b7217358a5d4f1bf1f4a331d" UNIQUE (id_user);


--
-- Name: dispatcher REL_f5573854004b28cf5fbcda9ef8; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dispatcher
    ADD CONSTRAINT "REL_f5573854004b28cf5fbcda9ef8" UNIQUE (id_user);


--
-- Name: driver UQ_3be4a3a92a855edc0a5e7fd83d9; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver
    ADD CONSTRAINT "UQ_3be4a3a92a855edc0a5e7fd83d9" UNIQUE (id_user);


--
-- Name: tariff UQ_b3980ba974e3ae6569836192678; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tariff
    ADD CONSTRAINT "UQ_b3980ba974e3ae6569836192678" UNIQUE (name);


--
-- Name: IDX_9d33554d4ff00194ba759b28b3; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_9d33554d4ff00194ba759b28b3" ON public.geoposition USING btree (id_car);


--
-- Name: order trg_calculate_order_fine; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER trg_calculate_order_fine BEFORE UPDATE ON public."order" FOR EACH ROW EXECUTE FUNCTION public.calculate_waiting_fine_trigger();


--
-- Name: message FK_014a0ff0535656437aac6ad8ca8; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.message
    ADD CONSTRAINT "FK_014a0ff0535656437aac6ad8ca8" FOREIGN KEY (id_dispatcher) REFERENCES public.dispatcher(id_dispatcher);


--
-- Name: order FK_01cdd2905ae08d8fcaf8e1b7465; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."order"
    ADD CONSTRAINT "FK_01cdd2905ae08d8fcaf8e1b7465" FOREIGN KEY (id_client) REFERENCES public.client(id_client);


--
-- Name: support_message FK_07973b4155a6d70a9ff40233019; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_message
    ADD CONSTRAINT "FK_07973b4155a6d70a9ff40233019" FOREIGN KEY (id_user) REFERENCES public."user"(id_user);


--
-- Name: car FK_1e722d0c578c0acce0ea10b513b; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.car
    ADD CONSTRAINT "FK_1e722d0c578c0acce0ea10b513b" FOREIGN KEY (id_driver) REFERENCES public.driver(id_driver);


--
-- Name: support_message FK_2c79630583311da7a2ac5ea56b1; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_message
    ADD CONSTRAINT "FK_2c79630583311da7a2ac5ea56b1" FOREIGN KEY (id_ticket) REFERENCES public.support_ticket(id_ticket);


--
-- Name: driver_review FK_3130afeef2d7b02ecedd2cfdd01; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver_review
    ADD CONSTRAINT "FK_3130afeef2d7b02ecedd2cfdd01" FOREIGN KEY (id_order) REFERENCES public."order"(id_order);


--
-- Name: driver FK_3be4a3a92a855edc0a5e7fd83d9; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.driver
    ADD CONSTRAINT "FK_3be4a3a92a855edc0a5e7fd83d9" FOREIGN KEY (id_user) REFERENCES public."user"(id_user);


--
-- Name: support_ticket FK_46f425d6372892883fdb443bfea; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_ticket
    ADD CONSTRAINT "FK_46f425d6372892883fdb443bfea" FOREIGN KEY (id_client) REFERENCES public.client(id_client);


--
-- Name: transaction_ FK_4ca99af935c21c1ce0df152b6bf; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.transaction_
    ADD CONSTRAINT "FK_4ca99af935c21c1ce0df152b6bf" FOREIGN KEY (id_wallet) REFERENCES public.wallet(id_wallet);


--
-- Name: support_ticket FK_62a4d37c019e0d68f01d6045415; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_ticket
    ADD CONSTRAINT "FK_62a4d37c019e0d68f01d6045415" FOREIGN KEY (id_dispatcher) REFERENCES public.dispatcher(id_dispatcher);


--
-- Name: car FK_63882491f3731da1b741a2b7cbc; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.car
    ADD CONSTRAINT "FK_63882491f3731da1b741a2b7cbc" FOREIGN KEY (id_car_type) REFERENCES public.car_type(id_car_type);


--
-- Name: order FK_7dbdeeeef9f11f06f9e292ad293; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."order"
    ADD CONSTRAINT "FK_7dbdeeeef9f11f06f9e292ad293" FOREIGN KEY (id_tariff) REFERENCES public.tariff(id_tariff);


--
-- Name: wallet FK_80153a312c63fc6bfc7853624c1; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.wallet
    ADD CONSTRAINT "FK_80153a312c63fc6bfc7853624c1" FOREIGN KEY (id_driver) REFERENCES public.driver(id_driver);


--
-- Name: bank_card FK_8df86f8f526eb1dfe45900d4696; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bank_card
    ADD CONSTRAINT "FK_8df86f8f526eb1dfe45900d4696" FOREIGN KEY (id_client) REFERENCES public.client(id_client);


--
-- Name: geoposition FK_9d33554d4ff00194ba759b28b32; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.geoposition
    ADD CONSTRAINT "FK_9d33554d4ff00194ba759b28b32" FOREIGN KEY (id_car) REFERENCES public.car(id_car);


--
-- Name: client_review FK_b28e9b7517de3068541eb100a50; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client_review
    ADD CONSTRAINT "FK_b28e9b7517de3068541eb100a50" FOREIGN KEY (id_order) REFERENCES public."order"(id_order);


--
-- Name: client FK_b6b7217358a5d4f1bf1f4a331d0; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.client
    ADD CONSTRAINT "FK_b6b7217358a5d4f1bf1f4a331d0" FOREIGN KEY (id_user) REFERENCES public."user"(id_user);


--
-- Name: support_ticket FK_e7cee17479fe29cc203580d8c74; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.support_ticket
    ADD CONSTRAINT "FK_e7cee17479fe29cc203580d8c74" FOREIGN KEY (id_order) REFERENCES public."order"(id_order);


--
-- Name: order FK_f509f29de3965de1ac010011ba9; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."order"
    ADD CONSTRAINT "FK_f509f29de3965de1ac010011ba9" FOREIGN KEY (id_driver) REFERENCES public.driver(id_driver);


--
-- Name: dispatcher FK_f5573854004b28cf5fbcda9ef8a; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dispatcher
    ADD CONSTRAINT "FK_f5573854004b28cf5fbcda9ef8a" FOREIGN KEY (id_user) REFERENCES public."user"(id_user);


--
-- Name: message FK_fe040ea2b3e02e141b78745a116; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.message
    ADD CONSTRAINT "FK_fe040ea2b3e02e141b78745a116" FOREIGN KEY (id_client) REFERENCES public.client(id_client);


--
-- PostgreSQL database dump complete
--

\unrestrict cOPlhgyz5l7TXLp6O5VxfVMpdnfvnisLI80fehXb0ChhbEKnqpNbXyoCygvlRG9

