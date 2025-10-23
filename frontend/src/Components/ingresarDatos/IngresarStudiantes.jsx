
import axios from "axios";

const Student = [
    {
        "idCarrera":1,
      "firstName": "Juan",
      "lastName": "Pérez Diaz",
      "dni": "72345678",
      "gender": "Male",
      "age": 25,
      "email": "juan@gmail.com"
    },
    {
        "idCarrera":2,
      "firstName": "Lucas",
      "lastName": "Prado Perea",
      "dni": "74345028",
      "gender": "Male",
      "age": 22,
      "email": "LucasPrado@gmail.com"
    },
    {
        "idCarrera":3,
      "firstName": "Julia",
      "lastName": "Garcia Torres",
      "dni": "74512456",
      "gender": "Female",
      "age": 20,
      "email":"juliaGarcia@gmail.com"
    },
    {
        "idCarrera":4,
      "firstName": "carlos",
      "lastName": "Acosta Aguilar",
      "dni": "74896512",
      "gender": "Male",
      "age": 21,
      "email": "CarlosAcosta@gmail.com"
    },
    {
        "idCarrera":5,
      "firstName": "Maria",
      "lastName": "Lobato Torres",
      "dni": "74154632",
      "gender": "Female",
      "age": 25,
      "email": "MariaLobato@gmail.com"
    },
    {
        "idCarrera":5,
      "firstName": "Kenner",
      "lastName": "Baldeo Castro",
      "dni": "71359462",
      "gender": "Male",
      "age": 24,
      "email": "KennerBaldeon@gmail.com"
    },
    {
        "idCarrera":6,
      "firstName": "Marjorie",
      "lastName": "Cabudiba Gonzales",
      "dni": "79648123",
      "gender": "Female",
      "age": 25,
      "email": "MarjorieCabudiba@gmail.com"
    },
    {
        "idCarrera":7,
      "firstName": "Grizly",
      "lastName": "Chota Satalaya",
      "dni": "71546823",
      "gender": "Female",
      "age": 23,
      "email": "GrizlyChota@gmail.com"
    },
    {
        "idCarrera":8,
      "firstName": "Kenji",
      "lastName": "Dueñas piña",
      "dni": "75986413",
      "gender": "Male",
      "age": 25,
      "email": "KenjiDueñas@gmail.com"
    },
    {
        "idCarrera":9,
        "firstName": "Rosario",
        "lastName": "Encinas Ruiz",
        "dni": "74986512",
        "gender": "Female",
        "age": 24,
        "email": "RosarioEncinas@gmail.com"
    },
    {
        "idCarrera":10,
        "firstName": "Elias",
        "lastName": "Falcon Arce",
        "dni": "71684937",
        "gender": "Male",
        "age": 26,
        "email": "EliasFalcon@gmail.com"
    },
    {
        "idCarrera":11,
        "firstName": "Marco",
        "lastName": "Garate Ojanama",
        "dni": "76948531",
        "gender": "Male",
        "age": 27,
        "email": "MarcoGarate@gmail.com"
    },
    {
        "idCarrera":1,
        "firstName": "Edwin",
        "lastName": "Gonzales Chavez",
        "dni": "79864824",
        "gender": "Male",
        "age": 25,
        "email": "EdwinGonzales@gmail.com"
    },
    {
        "idCarrera":2,
        "firstName": "Steysi",
        "lastName": "Paredes Valasquez",
        "dni": "71548623",
        "gender": "Female",
        "age": 24,
        "email": "SteysiParedes@gmail.com"
    },
    {
        "idCarrera":3,
        "firstName": "Diner",
        "lastName": "Navarro Mozombite",
        "dni": "72215467",
        "gender": "Male",
        "age": 24,
        "email": "DinerNavarro@gmail.com"
    },
    {
        "idCarrera":4,
        "firstName": "Marcelo",
        "lastName": "Mozombite Manihuari",
        "dni": "72154679",
        "gender": "Male",
        "age": 25,
        "email": "MarceloManihuari@gmail.com"
    },
    {
        "idCarrera":5,
        "firstName": "Julio",
        "lastName": "Del Aguila Carrion",
        "dni": "75649823",
        "gender": "Male",
        "age": 24,
        "email": "Juliodelaguila@gmail.com"
    },
    {
        "idCarrera":6,
        "firstName": "Airton",
        "lastName": "Gonzales Torres",
        "dni": "78451234",
        "gender": "Male",
        "age": 25,
        "email": "AirtonGonzales@gmail.com"
    },
    {
        "idCarrera":7,
        "firstName": "Abner",
        "lastName": "La torre Quiroz",
        "dni": "75315948",
        "gender": "Male",
        "age": 25,
        "email": "AbnerLatorre@gmail.com"
    },
    {
        "idCarrera":8,
        "firstName": "Ernesto",
        "lastName": "Luna Urquia",
        "dni": "74185296",
        "gender": "Male",
        "age": 26,
        "email": "EnestoLuna@gmail.com"
    },
    {
        "idCarrera":9,
        "firstName": "Lenin",
        "lastName": "Soria Vasques",
        "dni": "75194682",
        "gender": "Male",
        "age": 25,
        "email": "Leninsoria@gmail.com"
    },
    {
        "idCarrera":10,
        "firstName": "Oscar",
        "lastName": "Flores Flores",
        "dni": "71345628",
        "gender": "Male",
        "age": 25,
        "email": "OscarFlores@gmail.com"
    },
    {
        "idCarrera":11,
        "firstName": "Franchesca",
        "lastName": "Gomez Oroche",
        "dni": "71674962",
        "gender": "Female",
        "age": 25,
        "email": "FranchescaGomez@gmail.com"
    },
    {
        "idCarrera":1,
        "firstName": "Lucia",
        "lastName": "Galindo Bardales",
        "dni": "75244241",
        "gender": "Female",
        "age": 25,
        "email": "LuciaGalindo@gmail.com"
    },
    {
        "idCarrera":2,
        "firstName": "Juan",
        "lastName": "Navarro Vasquez",
        "dni": "74698124",
        "gender": "Male",
        "age": 25,
        "email": "JuanNavarro@gmail.com"
    },
    {
        "idCarrera":3,
        "firstName": "Mario",
        "lastName": "Ramirez De Souza",
        "dni": "73194685",
        "gender": "Male",
        "age": 23,
        "email": "MarioRamirez@gmail.com"
    },
    {
        "idCarrera":4,
        "firstName": "Rafael",
        "lastName": "Rengifo Melendes",
        "dni": "79684512",
        "gender": "Male",
        "age": 25,
        "email": "RafaelMelendes@gamil.com"
    },
    {
        "idCarrera":5,
        "firstName": "Gustavo",
        "lastName": "Rodriguez Cuespan",
        "dni": "74685316",
        "gender": "Male",
        "age": 25,
        "email": "GustavoRodriguez@gmail.com"
    },
    {
        "idCarrera":6,
        "firstName": "Sidany",
        "lastName": "Rodriguez Pisco",
        "dni": "74986521",
        "gender": "Male",
        "age": 25,
        "email": "SidanyRodriguez@example.com"
    },
    {
        "idCarrera":7,
        "firstName": "Ximena",
        "lastName": "Vargas Celestino",
        "dni": "73194685",
        "gender": "Female",
        "age": 24,
        "email": "XimenaVargas@gmail.com"
    }
    ];
  

const apiUrl = process.env.REACT_APP_API_URL; 
const RegistrarStudent = () => {
  
    const handleSubmit = () => {
        Student.forEach(course => {
        axios.post(apiUrl+'/Student', course)
          .then(response => {
            console.log(`Students  submitted successfully`, response);
          })
          .catch(error => {
            console.error(`There was an error submitting the Students!`, error);
          });
      });
    };
  
    return (
      <div>
        <button onClick={handleSubmit}>Submit All Students</button>
      </div>
    );
  };
  
  export default RegistrarStudent;