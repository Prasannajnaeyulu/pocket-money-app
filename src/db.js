import Dexie from 'dexie';

export const db = new Dexie('PocketMoneyApp');

db.version(1).stores({
  kids: '++id, name',
  tasks: '++id, name, points',
  rewards: '++id, name, pointsCost',
  completions: '++id, kidId, taskId, points, date',
  redemptions: '++id, kidId, rewardId, pointsCost, date, approved',
});
