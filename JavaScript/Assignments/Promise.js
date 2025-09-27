let flag = false
async function start()
{
return new Promise((resolve, reject)=>{
setTimeout(()=>{
    console.log(".....start");
    if (flag)
    {
        resolve("Start function resolved.");
    }
    else
    {
        reject("Start Function Failed");
    }
},3000);
});
}

async function end()
{
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            console.log("...end");
            resolve("End function resolved");
        }, 3000);
    });
}
/*
start().then((value)=>{
    console.log(value);
    end().then((value)=>{
        console.log(value);
    })
    }).catch((value)=>{
        console.log(value);
})
*/
await start();
await end();