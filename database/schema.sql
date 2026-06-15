CREATE DATABASE lost_found_campus;
USE lost_found_campus;
SHOW DATABASES;
SHOW TABLES;
USE lost_found_campus;
SELECT DATABASE();


CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(30),
    role ENUM('user','admin') DEFAULT 'user',
    status ENUM('active','inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
SHOW TABLES;

CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SHOW TABLES;
DESC categories;


CREATE TABLE items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,

    type ENUM('lost','found') NOT NULL,

    status ENUM(
        'pending',
        'approved',
        'claimed',
        'rejected'
    ) DEFAULT 'pending',

    location VARCHAR(255),
    image VARCHAR(255),
    date_lost_found DATE,

    user_id INT NOT NULL,
    category_id INT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_item_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_item_category
        FOREIGN KEY (category_id)
        REFERENCES categories(category_id)
);
SHOW TABLES;


CREATE TABLE reports (
    report_id INT AUTO_INCREMENT PRIMARY KEY,

    item_id INT NOT NULL,
    user_id INT NOT NULL,

    report_type ENUM(
        'lost',
        'found',
        'claim'
    ),

    message TEXT,

    status ENUM(
        'pending',
        'reviewed',
        'resolved'
    ) DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_report_item
        FOREIGN KEY (item_id)
        REFERENCES items(item_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_report_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);
SHOW TABLES;


CREATE TABLE messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,

    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,

    item_id INT NOT NULL,

    content TEXT NOT NULL,

    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    is_read BOOLEAN DEFAULT FALSE,

    CONSTRAINT fk_sender
        FOREIGN KEY (sender_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_receiver
        FOREIGN KEY (receiver_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_message_item
        FOREIGN KEY (item_id)
        REFERENCES items(item_id)
        ON DELETE CASCADE
);
SHOW TABLES;


CREATE TABLE matches (
    match_id INT AUTO_INCREMENT PRIMARY KEY,

    lost_item_id INT NOT NULL,
    found_item_id INT NOT NULL,

    match_percentage DECIMAL(5,2),

    match_status ENUM(
        'pending',
        'confirmed',
        'rejected'
    ) DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (lost_item_id)
        REFERENCES items(item_id)
        ON DELETE CASCADE,

    FOREIGN KEY (found_item_id)
        REFERENCES items(item_id)
        ON DELETE CASCADE
);
SHOW TABLES;

INSERT INTO categories(name, description)
VALUES
('Electronics','Phones, laptops, chargers'),
('Documents','ID cards, passports'),
('Keys','House and vehicle keys'),
('Bags','Backpacks and handbags'),
('Clothes','Jackets and clothing'),
('Other','Miscellaneous items');

SELECT * FROM categories;

INSERT INTO users (
    first_name,
    last_name,
    email,
    password,
    phone_number
)
VALUES (
    'Emira',
    'Test',
    'emira@test.com',
    '123456',
    '123456789'
);

SELECT * FROM users;

INSERT INTO items (
    title,
    description,
    type,
    location,
    date_lost_found,
    user_id,
    category_id
)
VALUES (
    'iPhone 15',
    'Black iPhone lost near library',
    'lost',
    'University Library',
    '2026-06-01',
    1,
    1
);
SELECT * FROM items;

INSERT INTO items (
    title,
    type,
    user_id,
    category_id
)
VALUES (
    'Test Item',
    'lost',
    999,
    1
);



