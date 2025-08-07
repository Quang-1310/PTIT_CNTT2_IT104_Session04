"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function check(checkInfor) {
    if (typeof checkInfor === "string") {
        console.log(`${checkInfor.length} ký tự`);
    }
    else {
        if (checkInfor % 2 === 0) {
            console.log("Đây là số chẵn");
        }
        else {
            console.log("Đây là số lẻ");
        }
    }
}
check("demo123");
check(10);
//# sourceMappingURL=PTIT_CNTT2_IT104_Session04_Bai04.js.map