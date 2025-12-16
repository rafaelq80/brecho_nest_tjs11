import { IsNotEmpty, IsNumber, IsPositive } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({ name: "tb_postagens" })   
export class Produto {

    @PrimaryGeneratedColumn()   
    id: number;

    @IsNotEmpty()   
    @Column({ length: 255, nullable: false })  
    nome: string;

    @IsNotEmpty()   
    @Column({ length: 10, nullable: false })  
    tamanho: string;

    @IsNotEmpty()  
    @Column({ length: 100, nullable: false })   
    marca: string;

    @IsNotEmpty()  
    @IsPositive()
    @IsNumber({maxDecimalPlaces: 2})
    @Column({ type: "decimal", precision: 10, scale: 2, nullable: false })  
    preco: number;

    @IsNotEmpty()  
    @Column({ length: 500, nullable: false }) 
    foto: string;

    // Indica o lado MUITO do relacionamento, indicando que esse campo se conecta ao campo Produto da Model Categoria
    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria

}