interface Student{
    name: string,
    age: number,
    email: string
};

function addInforStudent(student: Student): void{
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} và email của tôi là ${student.email}`);
    
}

addInforStudent(
    {name: "Hung", age: 18, email: "Hung@gmail.com"}
)