'use strict';

const inArray = [
    {id: 1, name: 'Вася'},
    {id: 2, name: 'Петя'},
    {id: 1, name: 'Вася'},
];

const idArr = inArray
.map(e => (e.id));
console.log(idArr);

const nameArr = inArray
.map(e => (e.name));
console.log(nameArr);

const multuArr = idArr.concat(nameArr);
console.log(multuArr);


const resSet = new Set(multuArr);
console.log(resSet);