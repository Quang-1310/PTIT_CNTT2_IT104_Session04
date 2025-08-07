interface Person{
    name: string,
    age: number
};

interface Employee{
    EmployeeId: string,
    derparment: string
}

type StaffMember = Person & Employee;

function printStaffInfor(staff: StaffMember): void{
    console.log(`${staff.name}(${staff.age} tuổi), Mã nhân viên: ${staff.EmployeeId}-Phòng:${staff.derparment}`);
    
}

printStaffInfor({
    name: "Nguyễn Văn A",
    age: 28,
    EmployeeId: "EMP001",
    derparment: "Kế toán"
});
