/* HighlighterProductionDB
   Full setup script for SQL Server / SSMS.
   Creates tables, relationships, seed data, triggers, and stored procedures
   expected by the Node.js backend.
*/

IF DB_ID(N'HighlighterProductionDB') IS NULL
BEGIN
    CREATE DATABASE HighlighterProductionDB;
END;
GO

USE HighlighterProductionDB;
GO

/* Drop old objects for a clean rerun. Do not run this block on a database
   where you need to preserve existing data. */
DROP PROCEDURE IF EXISTS dbo.AddRawMaterialPurchase;
DROP PROCEDURE IF EXISTS dbo.AddProductManufacturing;
DROP PROCEDURE IF EXISTS dbo.AddProductSale;
GO

DROP TRIGGER IF EXISTS dbo.trg_RawMaterialPurchases_AfterInsert;
DROP TRIGGER IF EXISTS dbo.trg_ProductManufacturing_AfterInsert;
DROP TRIGGER IF EXISTS dbo.trg_ProductSales_AfterInsert;
GO

DROP TABLE IF EXISTS dbo.ProductManufacturing;
DROP TABLE IF EXISTS dbo.ProductSales;
DROP TABLE IF EXISTS dbo.RawMaterialPurchases;
DROP TABLE IF EXISTS dbo.Ingredients;
DROP TABLE IF EXISTS dbo.Products;
DROP TABLE IF EXISTS dbo.RawMaterials;
DROP TABLE IF EXISTS dbo.Employees;
DROP TABLE IF EXISTS dbo.Budget;
DROP TABLE IF EXISTS dbo.Positions;
DROP TABLE IF EXISTS dbo.Units;
GO

CREATE TABLE dbo.Units (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Units PRIMARY KEY,
    name NVARCHAR(100) NOT NULL CONSTRAINT UQ_Units_Name UNIQUE
);

CREATE TABLE dbo.Positions (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Positions PRIMARY KEY,
    name NVARCHAR(100) NOT NULL CONSTRAINT UQ_Positions_Name UNIQUE
);

CREATE TABLE dbo.Employees (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Employees PRIMARY KEY,
    full_name NVARCHAR(150) NOT NULL,
    position_id INT NOT NULL,
    salary DECIMAL(18,2) NOT NULL CONSTRAINT CK_Employees_Salary CHECK (salary >= 0),
    address NVARCHAR(255) NOT NULL,
    phone NVARCHAR(30) NOT NULL,
    CONSTRAINT FK_Employees_Positions
        FOREIGN KEY (position_id) REFERENCES dbo.Positions(id)
);

CREATE TABLE dbo.RawMaterials (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_RawMaterials PRIMARY KEY,
    name NVARCHAR(150) NOT NULL CONSTRAINT UQ_RawMaterials_Name UNIQUE,
    unit_id INT NOT NULL,
    quantity DECIMAL(18,3) NOT NULL CONSTRAINT DF_RawMaterials_Quantity DEFAULT 0,
    total_sum DECIMAL(18,2) NOT NULL CONSTRAINT DF_RawMaterials_TotalSum DEFAULT 0,
    CONSTRAINT CK_RawMaterials_Quantity CHECK (quantity >= 0),
    CONSTRAINT CK_RawMaterials_TotalSum CHECK (total_sum >= 0),
    CONSTRAINT FK_RawMaterials_Units
        FOREIGN KEY (unit_id) REFERENCES dbo.Units(id)
);

CREATE TABLE dbo.Products (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Products PRIMARY KEY,
    name NVARCHAR(150) NOT NULL CONSTRAINT UQ_Products_Name UNIQUE,
    unit_id INT NOT NULL,
    quantity DECIMAL(18,3) NOT NULL CONSTRAINT DF_Products_Quantity DEFAULT 0,
    total_sum DECIMAL(18,2) NOT NULL CONSTRAINT DF_Products_TotalSum DEFAULT 0,
    CONSTRAINT CK_Products_Quantity CHECK (quantity >= 0),
    CONSTRAINT CK_Products_TotalSum CHECK (total_sum >= 0),
    CONSTRAINT FK_Products_Units
        FOREIGN KEY (unit_id) REFERENCES dbo.Units(id)
);

CREATE TABLE dbo.Ingredients (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Ingredients PRIMARY KEY,
    product_id INT NOT NULL,
    raw_material_id INT NOT NULL,
    quantity DECIMAL(18,3) NOT NULL,
    CONSTRAINT CK_Ingredients_Quantity CHECK (quantity > 0),
    CONSTRAINT UQ_Ingredients_Product_RawMaterial UNIQUE (product_id, raw_material_id),
    CONSTRAINT FK_Ingredients_Products
        FOREIGN KEY (product_id) REFERENCES dbo.Products(id),
    CONSTRAINT FK_Ingredients_RawMaterials
        FOREIGN KEY (raw_material_id) REFERENCES dbo.RawMaterials(id)
);

CREATE TABLE dbo.Budget (
    id INT NOT NULL CONSTRAINT PK_Budget PRIMARY KEY,
    amount DECIMAL(18,2) NOT NULL CONSTRAINT CK_Budget_Amount CHECK (amount >= 0),
    CONSTRAINT CK_Budget_SingleRow CHECK (id = 1)
);

CREATE TABLE dbo.RawMaterialPurchases (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_RawMaterialPurchases PRIMARY KEY,
    raw_material_id INT NOT NULL,
    quantity DECIMAL(18,3) NOT NULL,
    total_sum DECIMAL(18,2) NOT NULL,
    purchase_date DATE NOT NULL,
    employee_id INT NOT NULL,
    CONSTRAINT CK_RawMaterialPurchases_Quantity CHECK (quantity > 0),
    CONSTRAINT CK_RawMaterialPurchases_TotalSum CHECK (total_sum > 0),
    CONSTRAINT FK_RawMaterialPurchases_RawMaterials
        FOREIGN KEY (raw_material_id) REFERENCES dbo.RawMaterials(id),
    CONSTRAINT FK_RawMaterialPurchases_Employees
        FOREIGN KEY (employee_id) REFERENCES dbo.Employees(id)
);

CREATE TABLE dbo.ProductSales (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_ProductSales PRIMARY KEY,
    product_id INT NOT NULL,
    quantity DECIMAL(18,3) NOT NULL,
    total_sum DECIMAL(18,2) NOT NULL,
    sale_date DATE NOT NULL,
    employee_id INT NOT NULL,
    CONSTRAINT CK_ProductSales_Quantity CHECK (quantity > 0),
    CONSTRAINT CK_ProductSales_TotalSum CHECK (total_sum > 0),
    CONSTRAINT FK_ProductSales_Products
        FOREIGN KEY (product_id) REFERENCES dbo.Products(id),
    CONSTRAINT FK_ProductSales_Employees
        FOREIGN KEY (employee_id) REFERENCES dbo.Employees(id)
);

CREATE TABLE dbo.ProductManufacturing (
    id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_ProductManufacturing PRIMARY KEY,
    product_id INT NOT NULL,
    quantity DECIMAL(18,3) NOT NULL,
    manufacture_date DATE NOT NULL,
    employee_id INT NOT NULL,
    CONSTRAINT CK_ProductManufacturing_Quantity CHECK (quantity > 0),
    CONSTRAINT FK_ProductManufacturing_Products
        FOREIGN KEY (product_id) REFERENCES dbo.Products(id),
    CONSTRAINT FK_ProductManufacturing_Employees
        FOREIGN KEY (employee_id) REFERENCES dbo.Employees(id)
);
GO

CREATE INDEX IX_Employees_PositionId ON dbo.Employees(position_id);
CREATE INDEX IX_RawMaterials_UnitId ON dbo.RawMaterials(unit_id);
CREATE INDEX IX_Products_UnitId ON dbo.Products(unit_id);
CREATE INDEX IX_Ingredients_ProductId ON dbo.Ingredients(product_id);
CREATE INDEX IX_Ingredients_RawMaterialId ON dbo.Ingredients(raw_material_id);
CREATE INDEX IX_RawMaterialPurchases_RawMaterialId ON dbo.RawMaterialPurchases(raw_material_id);
CREATE INDEX IX_RawMaterialPurchases_EmployeeId ON dbo.RawMaterialPurchases(employee_id);
CREATE INDEX IX_ProductSales_ProductId ON dbo.ProductSales(product_id);
CREATE INDEX IX_ProductSales_EmployeeId ON dbo.ProductSales(employee_id);
CREATE INDEX IX_ProductManufacturing_ProductId ON dbo.ProductManufacturing(product_id);
CREATE INDEX IX_ProductManufacturing_EmployeeId ON dbo.ProductManufacturing(employee_id);
GO

INSERT INTO dbo.Units (name) VALUES
(N'грамм'),
(N'килограмм'),
(N'штука'),
(N'литр'),
(N'упаковка');

INSERT INTO dbo.Positions (name) VALUES
(N'технолог'),
(N'кладовщик'),
(N'менеджер продаж'),
(N'бухгалтер'),
(N'оператор производства');

INSERT INTO dbo.Employees (full_name, position_id, salary, address, phone) VALUES
(N'Алия Нуртаева', 1, 340000, N'г. Алматы, ул. Абая 42', N'+7 701 218 45 67'),
(N'Марина Волкова', 2, 260000, N'г. Алматы, ул. Байтурсынова 18', N'+7 777 905 12 40'),
(N'Диана Сарсенова', 3, 310000, N'г. Алматы, пр. Достык 91', N'+7 705 489 30 22'),
(N'Екатерина Ким', 4, 295000, N'г. Алматы, ул. Жандосова 73', N'+7 747 643 19 88'),
(N'София Рахимова', 5, 245000, N'г. Алматы, мкр. Самал 12', N'+7 702 344 55 10');

INSERT INTO dbo.RawMaterials (name, unit_id, quantity, total_sum) VALUES
(N'mica powder', 1, 12800, 224000),
(N'titanium dioxide', 1, 5300, 92750),
(N'zinc stearate', 1, 4100, 61500),
(N'magnesium stearate', 1, 3900, 54600),
(N'dimethicone', 4, 34, 98600),
(N'iron oxide pigment', 1, 2600, 78000),
(N'shimmer pigment', 1, 4700, 159800),
(N'fragrance', 4, 18, 46800),
(N'packaging case', 3, 920, 230000),
(N'mirror insert', 3, 740, 118400);

INSERT INTO dbo.Products (name, unit_id, quantity, total_sum) VALUES
(N'Pearl Glow Highlighter', 3, 185, 351500),
(N'Rose Gold Highlighter', 3, 142, 291100),
(N'Champagne Shine Highlighter', 3, 176, 369600),
(N'Diamond Glow Palette', 5, 74, 244200),
(N'Soft Bronze Highlighter', 3, 96, 182400);

INSERT INTO dbo.Ingredients (product_id, raw_material_id, quantity) VALUES
(1, 1, 12),
(1, 2, 2),
(1, 7, 4),
(1, 9, 1),
(2, 1, 10),
(2, 6, 3),
(2, 7, 5),
(2, 9, 1),
(3, 1, 11),
(3, 3, 2),
(3, 7, 5),
(3, 9, 1),
(4, 1, 24),
(4, 2, 4),
(4, 6, 6),
(4, 7, 12),
(4, 9, 1),
(4, 10, 1),
(5, 1, 10),
(5, 6, 4),
(5, 7, 3),
(5, 9, 1);

INSERT INTO dbo.Budget (id, amount) VALUES (1, 2850000);

/* History rows are inserted before triggers are created, so they do not mutate
   the already seeded current stock and budget values. */
INSERT INTO dbo.RawMaterialPurchases (raw_material_id, quantity, total_sum, purchase_date, employee_id) VALUES
(1, 1800, 31500, '2026-05-03', 2),
(7, 1200, 40800, '2026-05-06', 2),
(9, 180, 45000, '2026-05-11', 4),
(5, 6, 17400, '2026-05-14', 1);

INSERT INTO dbo.ProductSales (product_id, quantity, total_sum, sale_date, employee_id) VALUES
(1, 26, 169000, '2026-05-07', 3),
(3, 34, 238000, '2026-05-10', 3),
(4, 10, 125000, '2026-05-15', 3);

INSERT INTO dbo.ProductManufacturing (product_id, quantity, manufacture_date, employee_id) VALUES
(1, 42, '2026-05-04', 5),
(3, 56, '2026-05-09', 1),
(4, 18, '2026-05-13', 5);
GO

CREATE OR ALTER TRIGGER dbo.trg_RawMaterialPurchases_AfterInsert
ON dbo.RawMaterialPurchases
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @purchase_total DECIMAL(18,2);
    SELECT @purchase_total = SUM(total_sum) FROM inserted;

    IF (SELECT amount FROM dbo.Budget WHERE id = 1) < @purchase_total
    BEGIN
        ROLLBACK TRANSACTION;
        THROW 50001, N'Недостаточно средств в бюджете для закупки сырья', 1;
    END;

    UPDATE rm
    SET
        rm.quantity = rm.quantity + src.quantity,
        rm.total_sum = rm.total_sum + src.total_sum
    FROM dbo.RawMaterials rm
    INNER JOIN (
        SELECT raw_material_id, SUM(quantity) AS quantity, SUM(total_sum) AS total_sum
        FROM inserted
        GROUP BY raw_material_id
    ) src ON rm.id = src.raw_material_id;

    UPDATE dbo.Budget
    SET amount = amount - @purchase_total
    WHERE id = 1;
END;
GO

CREATE OR ALTER TRIGGER dbo.trg_ProductManufacturing_AfterInsert
ON dbo.ProductManufacturing
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (
        SELECT 1
        FROM (
            SELECT
                ing.raw_material_id,
                SUM(ing.quantity * i.quantity) AS required_quantity
            FROM inserted i
            INNER JOIN dbo.Ingredients ing ON i.product_id = ing.product_id
            GROUP BY ing.raw_material_id
        ) req
        INNER JOIN dbo.RawMaterials rm ON rm.id = req.raw_material_id
        WHERE rm.quantity < req.required_quantity
    )
    BEGIN
        ROLLBACK TRANSACTION;
        THROW 50002, N'Недостаточно сырья для производства продукции', 1;
    END;

    DECLARE @ProductionCosts TABLE (
        product_id INT PRIMARY KEY,
        produced_quantity DECIMAL(18,3) NOT NULL,
        production_cost DECIMAL(18,2) NOT NULL
    );

    INSERT INTO @ProductionCosts (product_id, produced_quantity, production_cost)
    SELECT
        i.product_id,
        SUM(i.quantity) AS produced_quantity,
        SUM(CASE
            WHEN rm.quantity > 0 THEN (rm.total_sum / rm.quantity) * ing.quantity * i.quantity
            ELSE 0
        END) AS production_cost
    FROM inserted i
    INNER JOIN dbo.Ingredients ing ON i.product_id = ing.product_id
    INNER JOIN dbo.RawMaterials rm ON rm.id = ing.raw_material_id
    GROUP BY i.product_id;

    ;WITH RequiredMaterials AS (
        SELECT
            ing.raw_material_id,
            SUM(ing.quantity * i.quantity) AS required_quantity
        FROM inserted i
        INNER JOIN dbo.Ingredients ing ON i.product_id = ing.product_id
        GROUP BY ing.raw_material_id
    )
    UPDATE rm
    SET
        rm.total_sum = CASE
            WHEN rm.quantity <= req.required_quantity THEN 0
            ELSE rm.total_sum - ((rm.total_sum / NULLIF(rm.quantity, 0)) * req.required_quantity)
        END,
        rm.quantity = rm.quantity - req.required_quantity
    FROM dbo.RawMaterials rm
    INNER JOIN RequiredMaterials req ON rm.id = req.raw_material_id;

    UPDATE p
    SET
        p.quantity = p.quantity + pc.produced_quantity,
        p.total_sum = p.total_sum + pc.production_cost
    FROM dbo.Products p
    INNER JOIN @ProductionCosts pc ON p.id = pc.product_id;
END;
GO

CREATE OR ALTER TRIGGER dbo.trg_ProductSales_AfterInsert
ON dbo.ProductSales
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (
        SELECT 1
        FROM (
            SELECT product_id, SUM(quantity) AS sold_quantity
            FROM inserted
            GROUP BY product_id
        ) s
        INNER JOIN dbo.Products p ON p.id = s.product_id
        WHERE p.quantity < s.sold_quantity
    )
    BEGIN
        ROLLBACK TRANSACTION;
        THROW 50003, N'Недостаточно готовой продукции для продажи', 1;
    END;

    DECLARE @Sales TABLE (
        product_id INT PRIMARY KEY,
        sold_quantity DECIMAL(18,3) NOT NULL,
        sale_sum DECIMAL(18,2) NOT NULL,
        stock_cost DECIMAL(18,2) NOT NULL
    );

    INSERT INTO @Sales (product_id, sold_quantity, sale_sum, stock_cost)
    SELECT
        p.id,
        s.sold_quantity,
        s.sale_sum,
        CASE
            WHEN p.quantity > 0 THEN (p.total_sum / p.quantity) * s.sold_quantity
            ELSE 0
        END AS stock_cost
    FROM dbo.Products p
    INNER JOIN (
        SELECT product_id, SUM(quantity) AS sold_quantity, SUM(total_sum) AS sale_sum
        FROM inserted
        GROUP BY product_id
    ) s ON p.id = s.product_id;

    UPDATE p
    SET
        p.total_sum = CASE
            WHEN p.quantity <= s.sold_quantity THEN 0
            ELSE p.total_sum - s.stock_cost
        END,
        p.quantity = p.quantity - s.sold_quantity
    FROM dbo.Products p
    INNER JOIN @Sales s ON p.id = s.product_id;

    UPDATE dbo.Budget
    SET amount = amount + (SELECT SUM(sale_sum) FROM @Sales)
    WHERE id = 1;
END;
GO

CREATE OR ALTER PROCEDURE dbo.AddRawMaterialPurchase
    @raw_material_id INT,
    @quantity DECIMAL(18,3),
    @total_sum DECIMAL(18,2),
    @purchase_date DATE,
    @employee_id INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        BEGIN TRANSACTION;

        IF @quantity <= 0 OR @total_sum <= 0
            THROW 50010, N'Количество и сумма закупки должны быть больше нуля', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.RawMaterials WHERE id = @raw_material_id)
            THROW 50011, N'Сырьё не найдено', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.Employees WHERE id = @employee_id)
            THROW 50012, N'Сотрудник не найден', 1;

        IF (SELECT amount FROM dbo.Budget WHERE id = 1) < @total_sum
            THROW 50001, N'Недостаточно средств в бюджете для закупки сырья', 1;

        INSERT INTO dbo.RawMaterialPurchases
            (raw_material_id, quantity, total_sum, purchase_date, employee_id)
        VALUES
            (@raw_material_id, @quantity, @total_sum, @purchase_date, @employee_id);

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

CREATE OR ALTER PROCEDURE dbo.AddProductManufacturing
    @product_id INT,
    @quantity DECIMAL(18,3),
    @manufacture_date DATE,
    @employee_id INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        BEGIN TRANSACTION;

        IF @quantity <= 0
            THROW 50020, N'Количество производства должно быть больше нуля', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.Products WHERE id = @product_id)
            THROW 50021, N'Продукция не найдена', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.Employees WHERE id = @employee_id)
            THROW 50022, N'Сотрудник не найден', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.Ingredients WHERE product_id = @product_id)
            THROW 50023, N'Для продукции не задан состав ингредиентов', 1;

        IF EXISTS (
            SELECT 1
            FROM dbo.Ingredients ing
            INNER JOIN dbo.RawMaterials rm ON rm.id = ing.raw_material_id
            WHERE ing.product_id = @product_id
              AND rm.quantity < ing.quantity * @quantity
        )
            THROW 50002, N'Недостаточно сырья для производства продукции', 1;

        INSERT INTO dbo.ProductManufacturing
            (product_id, quantity, manufacture_date, employee_id)
        VALUES
            (@product_id, @quantity, @manufacture_date, @employee_id);

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

CREATE OR ALTER PROCEDURE dbo.AddProductSale
    @product_id INT,
    @quantity DECIMAL(18,3),
    @total_sum DECIMAL(18,2),
    @sale_date DATE,
    @employee_id INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        BEGIN TRANSACTION;

        IF @quantity <= 0 OR @total_sum <= 0
            THROW 50030, N'Количество и сумма продажи должны быть больше нуля', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.Products WHERE id = @product_id)
            THROW 50031, N'Продукция не найдена', 1;

        IF NOT EXISTS (SELECT 1 FROM dbo.Employees WHERE id = @employee_id)
            THROW 50032, N'Сотрудник не найден', 1;

        IF (SELECT quantity FROM dbo.Products WHERE id = @product_id) < @quantity
            THROW 50003, N'Недостаточно готовой продукции для продажи', 1;

        INSERT INTO dbo.ProductSales
            (product_id, quantity, total_sum, sale_date, employee_id)
        VALUES
            (@product_id, @quantity, @total_sum, @sale_date, @employee_id);

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

/* Quick checks */
SELECT * FROM dbo.Units;
SELECT * FROM dbo.Positions;
SELECT * FROM dbo.Employees;
SELECT * FROM dbo.RawMaterials;
SELECT * FROM dbo.Products;
SELECT * FROM dbo.Ingredients;
SELECT * FROM dbo.Budget;
GO
