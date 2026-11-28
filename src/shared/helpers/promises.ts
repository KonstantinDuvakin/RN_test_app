function myAll(promises: (Promise<any> | any)[]) {
  return new Promise((resolve, reject) => {
    const results: any[] = [];
    let done = 0;
    // TODO: пустой массив → resolve([])
    if (promises.length === 0) {
      return resolve([])
    }

    promises.forEach((p, i) => {
      Promise.resolve(p).then(
        val => {
          results[i] = val;
          // TODO: done++; если done === promises.length → resolve(results)
          done++
          if (done === promises.length) {
            resolve(results)
          }
        },
        reject, // первый реджект → сразу наружу
      );
    });
  });
}

function myRace(promises: (Promise<any> | any)[]) {
  return new Promise((resolve, reject) => {
    // TODO: на каждый промис навесить resolve/reject.
    // Первый, кто сеттлит — выигрывает; остальные вызовы resolve/reject игнорятся (промис уже сеттлен).
    promises.forEach(p => {
      Promise.resolve(p).then(resolve, reject)
    })
  });
}

function myAny(promises: (Promise<any> | any)[]) {
  return new Promise((resolve, reject) => {
    const errors: any[] = [];
    let rejected = 0;
    // TODO: пустой → reject(new AggregateError([], 'All promises were rejected'))

    if (promises.length === 0) {
      return reject(new AggregateError([], 'All promises were rejected'))
    }

    promises.forEach((p, i) => {
      Promise.resolve(p).then(
        resolve, // первый успех → сразу резолв
        err => {
          // TODO: errors[i] = err; rejected++
          errors[i] = err;
          rejected++
          // TODO: если rejected === promises.length → reject(new AggregateError(errors, '...'))
          if (rejected === promises.length) {
            reject(new AggregateError(errors, '...'))
          }
        },
      );
    });
  });
}

const myAllSettled = (promises: (Promise<any> | any)[]) => {
  return new Promise((resolve) => {
    const result: any[] = []
    let settled = 0

    if (promises.length === 0) {
      return resolve(result)
    }

    promises.forEach((p, i) => {
      Promise.resolve(p).then(val => {
        result[i] = {status: 'fulfilled', value: val}
        settled++
        if (settled === promises.length) {
          resolve(result)
        }
      }, err => {
        result[i] = { status: 'rejected', reason: err };
        settled++;
        if (settled === promises.length) {
          resolve(result);
        }
      })
    })
  })
};

const pool = async (tasks: Function[], limit: number) => {
  const result: any[] = []
  let nextIndex = 0

  const worker = async () => {
    while (nextIndex < tasks.length) {
      const current = nextIndex++
      result[current] = await tasks[current]()
    }
  }

  const workers = new Array(Math.min(limit, tasks.length)).fill(worker)

  await Promise.all(workers.map(w => w()));

  return result
}

const ok = (v: string, ms: number) => new Promise(r => setTimeout(() => r(v), ms));
const fail = (e: string, ms: number) =>
  new Promise((_, r) => setTimeout(() => r(e), ms));

// all: порядок сохраняется несмотря на разное время
myAll([ok('a', 30), ok('b', 10), 'c']).then(console.log);      // ['a','b','c']
myAll([ok('a', 30), fail('boom', 10)]).catch(e => console.log('all rejected:', e)); // boom

// race: быстрейший
myRace([ok('slow', 30), ok('fast', 10)]).then(console.log);    // 'fast'
myRace([fail('errFast', 10), ok('slow', 30)]).catch(e => console.log('race rej:', e)); // errFast

// any: первый успех, игнорит реджекты
myAny([fail('e1', 10), ok('win', 20)]).then(console.log);      // 'win'
myAny([fail('e1', 10), fail('e2', 20)]).catch(e => console.log(e.errors)); // ['e1','e2'] (AggregateError)
