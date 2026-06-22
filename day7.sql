-- ### Day 7 Exercises

-- ```sql
-- -- Exercise 1: Write a CREATE TABLE for tbl_region:
-- --   - Primary key: pk_bint_region_id (auto-increment bigint)
-- --   - Region name: vchr_region_name (varchar 200, NOT NULL)
-- --   - Foreign key to tbl_country: fk_bint_country_id
-- --   - Region code: chr_region_code (char 10)
-- --   - Audit fields: fk_bint_created_user_id, fk_bint_modified_user_id, tim_created (default NOW()), tim_modified
-- --   - Soft delete flag: chr_document_status char(1) default 'N'
-- --   - Unique constraint: (vchr_region_name, fk_bint_country_id)


create table tbl_region(
pk_bint_region_id INT GENERATED AS IDENTITY PRIMARY KEY,
vchr_region_name VARCHAR(200) NOT NULL, 
fk_bint_country_id INT,
chr_region_code CHAR(10),
fk_bint_created_user_id INT,
fk_bint_modified_user_id INT, 
tim_created TIMESTAMP DEFAULT NOW(),
tim_modified TIMESTAMP,
chr_document_status char(1) DEFAULT 'N',
CONSTRAINT fk_region_country
        FOREIGN KEY (fk_bint_country_id)
        REFERENCES tbl_country(pk_bint_country_id),

    CONSTRAINT unique_region_country
        UNIQUE (vchr_region_name, fk_bint_country_id)
);

-- Exercise 2: Write the INSERT with RETURNING for tbl_region

INSERT INTO tbl_region (
    vchr_region_name, fk_bint_country_id,chr_region_code,fk_bint_created_user_id,
) VALUES ($1, $2, $3, $4)
RETURNING pk_bint_region_id;

-- Exercise 3: Write the paginated SELECT with:
--   - Row_number() for slNo
--   - count(*) over() for intTotalCount
--   - json_build_object for country
--   - LEFT JOIN tbl_user for created/modified user names
--   - {WHERE_CONDITION}, {ORDER_BY}, {LIMITS} placeholders

SELECT Row_number() OVER(ORDER BY r.vchr_region_name ASC) AS "slNo",
r.pk_bint_region_id AS "intPk",
r.vchr_regio_name AS "strRegion",
COUNT(*) OVER() AS "intTotalCount"
json_build_object(
    'intPk', cr.pk_bint_country_id,
    'strNme', cr.vchr_country_name,
) AS "objCountry"
c.vchr_user_name AS "str_created_user",
m.vchr_user_name AS "str_modified_user",

FROM tbl_region r
LEFT JOIN tbl_country cr
ON r.fk_bint_country_id = cr.pk_bint_country_id

LEFT JOIN tbl_user c
ON r.fk_bint_created_user_id = c.pk_bint_user_id

LEFT JOIN tbl_user mu
ON r.fk_bint_modified_user_id = m.pk_bint_user_id

WHERE ({WHERE_CONDITION})
{ORDER_BY}
{LIMITS};


-- Exercise 4: Write the soft-delete UPDATE for tbl_region
UPDATE tbl_region SET chr_document_status ='D',
fk_bint_modified_user_id = $1,
tim_modified = $2
WHERE pk_bint_region_id IN (1, 2, 3)


Exercise 5: Write the reference-check UNION query
--   (check if any regions are linked to at least one other table in your schema)

SELECT 'CITY' AS module,
COUNT(*) AS count
FROM tbl_city
WHERE fk_bint_region_id IN (1, 2, 3)
AND chr_document_status = 'N'

UNION

SELECT 'COUNTRY' AS module,
COUNT(*) AS count
FROM tbl_country
WHERE fk_bint_region_id IN (1, 2, 3)
AND chr_document_status = 'N';
