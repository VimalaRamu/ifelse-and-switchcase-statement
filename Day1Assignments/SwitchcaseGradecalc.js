function studentscore(grade)
{
    let mark=100;                 //Declaring a Variable
    switch(true)
    {
        
        case (mark<grade) :
            console.log("B Grade");
            break;

        case (mark==grade) :
         console.log("A Grade");
         break;
         
        case (mark>grade) :
         console.log("A+ Grade");
         break;
         
         default:
            console.log("learnwell");        


    }}
        studentscore(78);

