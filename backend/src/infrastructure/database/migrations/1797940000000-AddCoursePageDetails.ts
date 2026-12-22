import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCoursePageDetails1797940000000 implements MigrationInterface {
    name = 'AddCoursePageDetails1797940000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "courses" ADD COLUMN IF NOT EXISTS "overview" jsonb`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD COLUMN IF NOT EXISTS "thumbnailUrl" character varying`);
        await queryRunner.query(`ALTER TABLE "lessons" ADD COLUMN IF NOT EXISTS "durationSeconds" integer`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN IF EXISTS "durationSeconds"`);
        await queryRunner.query(`ALTER TABLE "lessons" DROP COLUMN IF EXISTS "thumbnailUrl"`);
        await queryRunner.query(`ALTER TABLE "courses" DROP COLUMN IF EXISTS "overview"`);
    }
}
