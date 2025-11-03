CREATE TABLE users (
    portfolio_uuid varchar(36) PRIMARY KEY,
    password_hash varchar(255),
    firstname varchar(255),
    name varchar(255),
    email varchar(255),
    phone varchar(255),
    image TEXT
);

CREATE TABLE experiences (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),
    description TEXT,
    date_start varchar(255),
    date_end varchar(255),
    categorie varchar(255),

    user_uuid VARCHAR(36) NOT NULL,
    FOREIGN KEY (user_uuid) REFERENCES users(portfolio_uuid) ON DELETE CASCADE
);

CREATE TABLE schools (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),
    city varchar(255),
    categorie varchar(255),

    user_uuid VARCHAR(36) NOT NULL,
    FOREIGN KEY (user_uuid) REFERENCES users(portfolio_uuid) ON DELETE CASCADE
);

CREATE TABLE degrees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),

    user_uuid VARCHAR(36) NOT NULL,
    FOREIGN KEY (user_uuid) REFERENCES users(portfolio_uuid) ON DELETE CASCADE
);

CREATE TABLE skills (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),
    lvl int,
    categorie varchar(255),

    user_uuid VARCHAR(36) NOT NULL,
    FOREIGN KEY (user_uuid) REFERENCES users(portfolio_uuid) ON DELETE CASCADE
);