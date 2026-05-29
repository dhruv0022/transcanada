import {Injectable, OnModuleDestroy} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import {Pool, QueryResult, QueryResultRow} from 'pg';

@Injectable()
export class DatabaseService {
    private readonly pool: Pool;

    constructor(private  readonly configService: ConfigService) {
        this.pool = new Pool({
            host: this.configService.get<string>('DB_HOST'),
            port: Number(this.configService.get<string>('DB_PORT')),
            user: this.configService.get<string>('DB_USERNAME'),
            password: this.configService.get<string>('DB_PASSWORD'),
            database: this.configService.get<string>('DB_DATABASE'),
        });
  
    }

    async checkConnection(){
        const result = await this.pool.query(`
                SELECT 
                    current_database() AS database,
                    PostGIS_Version() AS postgis_version,
                    COUNT(*)::int AS ticket_count
                FROM tickets;
            `);

        const row = result.rows[0];

        return{
            database: row.database,
            postgisVersion: row.postgis_version,
            ticketCount: row.ticket_count,
        };
        }

        // async onModuleDestroy(): Promise<void>{
        //     await this.pool.end();
        // }
    } 