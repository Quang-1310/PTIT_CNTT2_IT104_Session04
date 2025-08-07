//B1: Tao ra cac kieu du lieu

interface Subject{
    SubjectName: string;
    score: number | string;
};

interface Student{
    name: string;
    age: number;
    subjects: Subject[]
};

let students: Student[] = []
//B2: Xay dung cac ham theo yeu cau
function addStudent(student: Student): void{
    students.push(student);
    console.log("Them sinh vien thanh cong");
}

function updateStudent(name:string, newName:string, newAge: number):void{
    let findStudent = students.find(student => student.name === name);
    if(findStudent){
        findStudent.name = newName;
        findStudent.age = newAge;
    }
    else{
        console.log("Khong tim thay sinh vien");
        
    }
}

function deleteStudent(name:string): void{
    let deleteIndex = students.findIndex((student) => student.name === name);
    if(deleteIndex != -1){
        students.splice(deleteIndex,1);
    }
    else{
        console.log("Khong tim thay sinh vien");
        
    }
}

function convert(score:string): number{
    switch(score){
        case "A":
            return 10;
        case "B":
            return 8;
        case "C":
            return 6;
        case "D":
            return 4;
        default:
            console.log("Khong hop le");
            return 0;
    }
}

function avg(student: Student){
    let total = student.subjects.reduce((acc, element) => {
        if(typeof element.score === "number"){
            return acc + element.score
        }
        else{
            return acc + convert(element.score)
        }
    },0)
    return total / student.subjects.length;
}

function rank(student: Student): string{
    let avgScore = avg(student);
    if(avgScore >= 8.5){
        return "Gioi"
    }
    else if(avgScore >= 6.5){
        return "Kha"
    }
    else if(avgScore >= 5){
        return "Trung binh"
    }
    else{
        return "Yeu"
    }
}

function showStudent(student: Student[]): void{
    console.log("Danh sach sinh vien");
    students.forEach(student => {
        let avgScore = avg(student);
        let studnetRank = rank(student);
        console.log(`Ten: ${student.name}, Tuoi: ${student.age}, ĐTB: ${avgScore}, xếp loại: ${studnetRank}`);
        
    })
    
}
//B3: Goi ham kiem tra

addStudent({
    name: "Nguyen Van A",
    age: 20,
    subjects:[
        {SubjectName : "Math", score: 8.0},
        {SubjectName : "History", score: 7.0}
    ]
});

showStudent(students);