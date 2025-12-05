const ac = document.getElementById(`ac`);
const del = document.getElementById(`del`);
const percent = document.getElementById(`percent`);
const div = document.getElementById(`div`);
const seven = document.getElementById(`seven`);
const eight = document.getElementById(`eight`);
const nine = document.getElementById(`nine`);
const four = document.getElementById(`four`);
const five = document.getElementById(`five`);
const six = document.getElementById(`six`);
const one = document.getElementById(`one`);
const two = document.getElementById(`two`);
const three = document.getElementById(`three`);
const plusMinus = document.getElementById(`plusMinus`);
const mul = document.getElementById(`mul`);
const minus = document.getElementById(`minus`);
const teng = document.getElementById(`teng`);
const target = document.getElementById(`target`);
const plus = document.getElementById(`plus`);
const dot = document.getElementById(`dot`);
const zero = document.getElementById(`zero`);

let fnumber;
let amal;

ac.addEventListener(`click`, function(){
    target.textContent = "0";
});

del.addEventListener('click', () => {
  target.textContent = target.textContent.slice(0, -1);
});

percent.addEventListener('click', () => {
  target.textContent = target.textContent / 100 * snumber;
});

dot.addEventListener(`click`, () => {
    if(!target.textContent.includes(`.`)){
        target.textContent += `.`
    }
});

div.addEventListener(`click`, () => {
    fnumber = +target.textContent;
    amal = "/";
    target.textContent = "0";
});

seven.addEventListener('click', () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }    

    let content = target.textContent;
    content += "7";
    target.textContent  = content;
});

eight.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }  

    let content = target.textContent;
    content += `8`;
    target.textContent = content;
});
nine.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }  

    let content = target.textContent;
    content += `9`;
    target.textContent = content;
});
four.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }  

    let content = target.textContent;
    content += `4`;
    target.textContent = content;
});
five.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }  

    let content = target.textContent;
    content += `5`;
    target.textContent = content;
});
six.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }  

    let content = target.textContent;
    content += `6`;
    target.textContent = content;
});
one.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    } 

    let content = target.textContent;
    content += `1`;
    target.textContent = content;
});
two.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    } 

    let content = target.textContent;
    content += `2`;
    target.textContent = content;
});
three.addEventListener(`click`, () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    } 

    let content = target.textContent;
    content += `3`;
    target.textContent = content;
});
zero.addEventListener('click', () => {
    if(target.textContent === `0`) {
        target.textContent = ``;
    }    

    let content = target.textContent;
    content += "0";
    target.textContent  = content;
});


plus.addEventListener(`click`, () => {
    fnumber = +target.textContent;
    amal = "+";
    target.textContent = "0";
});

plusMinus.addEventListener('click', () => {
  target.textContent = target.textContent * -1;
});

mul.addEventListener(`click`, () => {
    fnumber = +target.textContent;
    amal = "*";
    target.textContent = "0";
});

minus.addEventListener(`click`, () => {
    fnumber = +target.textContent;
    amal = "-";
    target.textContent = "0";
});


let snumber;
let result;

teng.addEventListener(`click`, () => {
    if (amal === `+`) {
        snumber = +target.textContent;
        result =  fnumber + snumber;
    } else if (amal === `-`) {
        snumber = target.textContent;
        result = fnumber - snumber;
    } else if (amal === `*`) {
        snumber = target.textContent;
        result = fnumber * snumber;
    } else if (amal === `/`) {
        snumber = target.textContent;
        result = fnumber / snumber;
    }
    target.textContent = result;
});