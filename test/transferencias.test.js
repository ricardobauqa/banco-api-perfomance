import http from 'k6/http';
import { check, sleep } from 'k6';
import {obterToken} from '../Helpers/autenticacao.js'


export const options = {
  iterations:1
  };

export default function () {
  const token = obterToken()     
  const url = 'http://localhost:3000/transferencias';
  const payload = JSON.stringify({
    contaOrigem: 1,
    contaDestino: 2,
    valor: 100,
    token: token});
  const params = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  };
  const response = http.post(url, payload, params);
  check(response, {
    'status is 201': (r) => r.status === 201,
    'response body': (r) => r.body.includes('Transferência realizada com sucesso'),
  });
  sleep(1);
}