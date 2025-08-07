"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function checkSNT(input) {
    if (input < 2) {
        return false;
    }
    for (let i = 2; i < Math.sqrt(input); i++) {
        if (input % i === 0) {
            return false;
        }
    }
    return true;
}
function processInput(input) {
    if (typeof input === "string") {
        if (/\d/.test(input) && /[a-zA-Z]/.test(input)) {
            let num = input.replace(/[^0-9]/g, '');
            console.log(`${num.length} ký tự`);
        }
        else if (/\d/.test(input) && /[a-zA-Z]/.test(input) === false) {
            let num = parseInt(input);
            num = num * num;
            console.log(num);
        }
    }
    else if (typeof input === "number") {
        if (checkSNT(input)) {
            console.log("Là số nguyên tố");
        }
        else {
            console.log("Không phải số nguyên tố");
        }
    }
    else {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
processInput("123");
processInput("abc123!");
processInput(7);
processInput(true);
//# sourceMappingURL=PTIT_CNTT2_IT104_Session04_Bai07.js.map