import mysql2 from 'mysql2'

const db =  mysql2.createConnection({database:"gomaa",user:"root",password:"",host:"localhost"})


export default db