var OriginalNum;
OriginalNum = -12345;
console.log("Reverse number of ".concat(OriginalNum, " is ").concat(reverseNum(OriginalNum)));
function reverseNum(Num) {
    var reversedNum = 0;
    var isNegative = false;
    if (Num < 0) {
        isNegative = true;
    }
    Num = Math.abs(Num);
    while (Num != 0) {
        var digit = Num % 10;
        reversedNum = reversedNum * 10 + digit;
        Num = Math.floor(Num / 10);
    }
    if (isNegative) {
        reversedNum = -reversedNum;
    }
    return reversedNum;
}
