create database bdTeste;

use bdTeste;

create table tbCliente(
	idCliente int primary key auto_increment,
    nomeCliente varchar(40),
    cpfCliente varchar(14)
);

DROP TABLE IF EXISTS tbCliente;

insert into tbCliente values (null, "Victoria Peixoto",'111');
insert into tbCliente values (null, "Rodolfo Farinha",'222');
insert into tbCliente values (null, "Guilherme Enrique",'333');


select * from tbCliente;