create table users
(
    id            serial primary key,
    cpf           varchar(11) unique  not null,
    phone         varchar(11) unique  not null,
    name          varchar(100)        not null,
    last_name     varchar(100)        not null,
    email         varchar(100) unique not null,
    cep           varchar(8)          not null,
    road          varchar(100)        not null,
    house_number  varchar(30)         not null,
    complement    varchar(200),
    password_hash varchar(100)        not null,
    cadunico      varchar(11) unique  not null,
    created_at    timestamp           not null default now(),
    updated_at    timestamp           not null default now()
);

create table pets
(
    id            serial primary key,
    user_id       integer                                             not null references users (id) on delete cascade,
    name          varchar(100)                                        not null,
    specie        varchar(50) check ( specie in ('Cachorro', 'Gato')) not null,
    gender        varchar(50) check ( gender in ('Macho', 'Fêmea'))   not null,
    race          varchar(50),
    weight        double precision check (weight > 0),
    date_of_birth date                                                not null,
    observations  text,
    castrated     boolean                                             not null default false,
    created_at    timestamp                                           not null default now(),
    updated_at    timestamp                                           not null default now()
);

create table appointments
(
    id           serial primary key,
    pet_id       integer                                                               not null references pets (id) on delete cascade,
    scheduled_at timestamp                                                             not null,
    status       varchar(50) check ( status in ('Agendado', 'Concluído', 'Cancelado')) not null default 'Agendado',
    created_at   timestamp                                                             not null default now(),
    updated_at   timestamp                                                             not null default now()
);

create table reset_code
(
    id         serial primary key,
    user_id    integer    not null references users (id) on delete cascade,
    code       varchar(6) not null,
    expires_at timestamp  not null,
    used       boolean    not null default false,
    created_at timestamp  not null default now()
);


