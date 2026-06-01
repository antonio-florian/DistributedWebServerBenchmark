import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
  stages: [
    { duration: '20s', target: 50 },
    { duration: '20s', target: 100 },
    { duration: '20s', target: 200 },
  ],
};

export default function () {
  http.get('http://localhost:3000/process-medium');
  sleep(0.1);
}
