//Switch
let grade = ['A','B','C','D','F'];
for(let g of grade)
{
    switch(g)
    {
        case 'A': console.log(`${g}..For..Excellent`);
        break;
        case 'B': console.log(`${g}..For..Good`);
        break;
        case 'C': console.log(`${g}..For..Average`);
        break;
        case 'D': console.log(`${g}..For..OK OK`);
        break;
        default: console.log(`${g}..No Such Grade`);
        break;
    }
}