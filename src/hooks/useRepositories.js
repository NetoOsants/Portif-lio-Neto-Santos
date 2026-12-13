import {useEffect,useState} from 'react';
import {fetchRepositories} from '../services/api';
export function useRepositories() {
  const [attempt,setAttempt] = useState(0);
  const [result,setResult] = useState({status:'loading'});
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      controller.abort();
      setResult({status:'error'});
    }, 7000);
    setResult({status:'loading'});
    fetchRepositories(controller.signal)
      .then(repos => { if (!controller.signal.aborted) setResult({status:'ready',repos}); })
      .catch(() => { if (!controller.signal.aborted) setResult({status:'error'}); })
      .finally(() => clearTimeout(timeout));
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  },[attempt]);
  return {...result,retry:() => setAttempt(value => value + 1)};
}