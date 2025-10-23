import axios from "axios";

const RegistroPago = [

    {
        "idEstudiante":2,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":2,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":2,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":3,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":3,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":3,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":3,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":3,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":3,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":4,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":4,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":4,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":4,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":4,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":4,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":5,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":5,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":5,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":5,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":5,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":5,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":6,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":6,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":6,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":6,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":6,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":6,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":7,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":7,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":7,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":7,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":7,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":7,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":8,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":8,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":8,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":8,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":8,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":8,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":9,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":9,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":9,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":9,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":9,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":9,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":10,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":10,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":10,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":10,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":10,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":10,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":11,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":11,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":11,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":11,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":11,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":11,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
    },
    {
        "idEstudiante":112,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":112,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":112,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":12,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":12,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":12,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":13,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":13,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":13,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":13,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":13,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":13,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":14,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
        
    },
    {
        "idEstudiante":14,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":14,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    },
    {
        "idEstudiante":14,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":14,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":14,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    
    },
    {
        "idEstudiante":15,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":15,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":15,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":15,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":15,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":15,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":16,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":16,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    
    },
    {
        "idEstudiante":16,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":16,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":16,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":16,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":17,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":17,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":17,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":17,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":17,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
        
    },
    {
        "idEstudiante":17,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":118,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":118,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":18,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
       
    },
    {
        "idEstudiante":18,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":18,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":18,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":19,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
        
    },
    {
        "idEstudiante":19,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
       "estadoPago":true
        
    },
    {
        "idEstudiante":19,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
       
    },
    {
        "idEstudiante":19,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":19,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":19,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":20,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":20,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":20,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":20,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":20,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":20,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    
    },
    {
        "idEstudiante":21,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":21,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":21,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":21,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":21,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":21,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":22,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":22,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":22,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":22,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    
    },
    {
        "idEstudiante":22,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":22,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":23,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":23,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":23,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":23,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":23,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":23,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":24,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true,
        
    },
    {
        "idEstudiante":24,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":24,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":24,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":24,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":24,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":25,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":25,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":25,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":25,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":25,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":25,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":26,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    
    },
    {
        "idEstudiante":26,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":26,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":26,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":26,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":26,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":27,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":27,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":27,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":27,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":27,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":27,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
       
    },
    {
        "idEstudiante":28,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":28,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":28,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
       
    },
    {
        "idEstudiante":28,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":28,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":28,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":29,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
       
    },
    {
        "idEstudiante":29,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":29,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":29,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":29,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":29,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":30,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":30,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":30,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":30,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":30,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":30,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":31,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":31,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":31,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":31,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":31,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":31,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":32,
        "MotivoPago":"Matricula I",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":32,
        "MotivoPago":"Matricula II",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
       
    },
    {
        "idEstudiante":32,
        "MotivoPago":"Matricula III",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":32,
        "MotivoPago":"Matricula IV",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":32,
        "MotivoPago":"Matricula V",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
        
    },
    {
        "idEstudiante":32,
        "MotivoPago":"Matricula VI",
        "Monto":200.00,
        "fecha":"2023-06-21",
        "estadoPago":true
    
    }
]

const apiUrl = process.env.REACT_APP_API_URL; 

const Registro = () => {
  const handleSubmit = () => {
    RegistroPago.forEach(course => {
      axios.post(apiUrl+'/registroPago', course)
        .then(response => {
          console.log(`Course  submitted successfully`, response);
        })
        .catch(error => {
          console.error(`There was an error submitting the course!`, error);
        });
    });
  };

  return (
    <div>
      <button onClick={handleSubmit}>Submit All Pagos</button>
    </div>
  );
};

export default Registro;