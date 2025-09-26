
const db=require('../db');
class Patient{


    static async registerpatient(Patient_id,Patient_name,address,Date_of_Birth,Gender,email){
        return db.execute(
            'INSERT INTO patient(Patient_id,Patient_name,address,Date_of_Birth,Gender,email) VALUES(?,?,?,?,?,?)',
            [Patient_id,Patient_name,address,Date_of_Birth,Gender,email]
        )
    }
    static async registernurse(){
        return db.execute(

        )
    }
    static async registerdoctor(){
        return db.execute(
            
        )

    }
    static async registeradmin(){
        return db.execute(

        )

    }
    static async registerreceptionalist(){
        return db.execute(

        )

    }
}


