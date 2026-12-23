import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCertificates1798000000000 implements MigrationInterface {
    name = 'AddCertificates1798000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "certificates" (
                "id" character varying NOT NULL,
                "userId" character varying NOT NULL,
                "courseId" character varying NOT NULL,
                "recipientName" character varying NOT NULL,
                "courseTitle" character varying NOT NULL,
                "lessonCount" integer NOT NULL,
                "issuedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                CONSTRAINT "PK_certificates" PRIMARY KEY ("id"),
                CONSTRAINT "UQ_certificates_user_course" UNIQUE ("userId", "courseId"),
                CONSTRAINT "FK_certificates_user" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "certificates"`);
    }
}
