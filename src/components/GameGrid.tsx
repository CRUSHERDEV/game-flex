import React from 'react';

const games = [
  { title: 'Apex Legends', category: 'Action', thumbnail: '/assets/images/apexlegends.png', affiliate: '#' },
  { title: 'Call of Duty: Modern Warfare', category: 'Shooter', thumbnail: '/assets/images/codmw.png', affiliate: '#' },
  { title: 'FIFA 24', category: 'Sports', thumbnail: '/assets/images/fifa24.png', affiliate: '#' },
  { title: 'CarX Drift Racing', category: 'Racing', thumbnail: '/assets/images/carxdrift.png', affiliate: '#' },
];

const GameGrid = () => {
  return (
    <section className='bg-gray-50 py-12 px-4 md:px-12'>
      <h2 className='text-3xl font-bold text-center mb-8'>Top Games</h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
        {games.map((game, index) => (
          <div
            key={index}
            className='bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden'
          >
            <div className='flex-shrink-0'>
              <img
                src={game.thumbnail}
                alt={game.title}
                className='w-full h-48 sm:h-56 md:h-48 lg:h-56 object-cover'
              />
            </div>
            <div className='flex flex-col justify-between flex-1 p-4'>
              <div>
                <h3 className='text-xl font-semibold'>{game.title}</h3>
                <p className='text-gray-500 mt-1'>{game.category}</p>
              </div>
              <a
                href={game.affiliate}
                className='mt-4 w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition'
              >
                Get Game
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GameGrid;
