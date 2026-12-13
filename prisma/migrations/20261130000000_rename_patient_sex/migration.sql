ALTER TABLE `Patient`
    RENAME COLUMN `gender` TO `sex`,
    RENAME INDEX `Patient_gender_idx` TO `Patient_sex_idx`;
