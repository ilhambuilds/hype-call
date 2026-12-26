// Debug probe rev201 csvfix: breakpoint untuk inspeksi variabel WebStorm.
const rows = [
  { event: 'BOOTH', winner: 'PL1', wins: 5 },
  { event: 'BOOTH', winner: 'AAA', wins: 1 },
  { event: 'BOOTH', winner: 'ZZZ', wins: 0 },
];
const totalWins = rows.reduce((sum, r) => sum + r.wins, 0);
const event = rows[0].event;
const leaderboard = rows.map(r => r.winner + ':' + r.wins).join(',');
await new Promise(resolve => setTimeout(resolve, 5000));
console.log('DEBUG rows=' + rows.length + ' totalWins=' + totalWins + ' event=' + event);
console.log('DEBUG leaderboard=' + leaderboard);
