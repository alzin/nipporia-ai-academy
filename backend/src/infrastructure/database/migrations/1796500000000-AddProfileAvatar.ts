import { MigrationInterface, QueryRunner } from "typeorm";

// Lets members set a profile photo. Additive and nullable: existing profiles keep showing their initial.
export class AddProfileAvatar1796500000000 implements MigrationInterface {
    name = 'AddProfileAvatar1796500000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "profiles" ADD COLUMN IF NOT EXISTS "avatarUrl" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "profiles" DROP COLUMN IF EXISTS "avatarUrl"`);
    }
}
