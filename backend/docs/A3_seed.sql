INSERT INTO user_account (username, password_hash, role, email, display_name)
VALUES ('seed.owner', '<BCRYPT_HASH_PLACEHOLDER>', 'Pet Owner', 'seed.owner@pawpaw.test', 'Seed Owner');
-- same pattern for seed.staff, seed.vet, seed.admin
INSERT INTO veterinarian (user_id, name, email, specialization, license_number)
VALUES (<user_id>, 'Seed Veterinarian', 'seed.vet@pawpaw.test', 'General Practice', 'SEED-VET-001');