import http from 'k6/http';
import { check, sleep } from 'k6';
const postLogin = JSON.parse(open('../fixtures/postLogin.json'));



export const options = {
 stages: [
    { duration: '10s', target: 10 }, // Ramp-up para 10 usuários em 10 segundos
    { duration: '20s', target: 10 }, // Manter 10 usuários por 20 segundos
    { duration: '10s', target: 0 }, // Ramp-down para 0 usuários em 10 segundos
  ],    
 thresholds: {       
     http_req_duration: ['p(95)<500', 'max<5000'], // 95% das requisições devem ser menores que 500ms e o tempo máximo deve ser menor que 5000ms
     http_req_failed: ['rate<0.01'], // Menos de 1% das requisições devem falhar
    },
};

export default function () {
    const url = 'http://localhost:3000/login';
    console.log(postLogin);
    const payload = JSON.stringify(postLogin);

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };
    const response =http.post(url, payload, params);
    sleep(1);
    check (response, {
        'status is 200': (r) => r.status === 200,
        'response body': (r) => r.body.includes('token'),
        'token is string': (r) => typeof JSON.parse(r.body).token === 'string',
    });
}