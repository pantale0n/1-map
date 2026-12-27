'use strict';

const inArray = [
    {id: 1, name: 'Вася'},
    {id: 2, name: 'Петя'},
    {id: 1, name: 'Вася'},
];

const uniqueIds = new Set(inArray.map(user => user.id));
const result = [...uniqueIds].map(id => inArray.find(user => user.id === id));
console.log(result);