function check (checkInfor: string | number){
    if(typeof checkInfor === "string"){
        console.log(`${checkInfor.length} ký tự`);
        
    }
    else{
        if(checkInfor % 2 === 0 ){
            console.log("Đây là số chẵn");
            
        }
        else{
            console.log("Đây là số lẻ");
            
        }
    }
}

check("demo123");
check(10);