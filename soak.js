import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
  vus: 50,
  duration: '2m',
};

export default function () {
  http.get('http://localhost:3000/process-slow');
  sleep(0.2);
}
