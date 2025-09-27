import test, { expect } from "@playwright/test";

test('My first API test', async({request})=>{
    const response = await request.get('https://gorest.co.in/public/v2/users/8098276',
        {
            headers: {
                Accept: '*/*',
                Authorization: 'Bearer 0507664d9f998a99dd58408992b76b97f8c70fa2bb1cbee75af717fcfa102a28',
            },
        })
        expect(response.ok).toBeTruthy();
        const body =  response.json();
        console.log(body);
})