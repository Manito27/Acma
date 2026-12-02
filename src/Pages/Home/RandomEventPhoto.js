import React, { useEffect, useState } from 'react';
import foto1 from '../../assets/img/galeria/foto1.jpg';
import foto2 from '../../assets/img/galeria/foto2.jpeg';
import foto3 from '../../assets/img/galeria/foto3.jpeg';
import foto4 from '../../assets/img/galeria/foto4.jpeg';
import foto5 from '../../assets/img/galeria/foto5.jpeg';
import foto6 from '../../assets/img/galeria/foto6.jpeg';

const eventPhotos = [foto1, foto2, foto3, foto4, foto5, foto6];

const shufflePhotos = () => {
  const shuffled = [...eventPhotos];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
};

const RandomEventPhoto = ({ alt, className = '' }) => {
  const [shuffledPhotos] = useState(shufflePhotos);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setPreviousIndex(activeIndex);
      setActiveIndex((currentIndex) => (currentIndex + 1) % shuffledPhotos.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, shuffledPhotos]);

  useEffect(() => {
    if (previousIndex === null) return undefined;

    const transitionId = window.setTimeout(() => setPreviousIndex(null), 1000);
    return () => window.clearTimeout(transitionId);
  }, [previousIndex]);

  return (
    <div className={`random-event-photo-frame ${className}`.trim()} role="img" aria-label={alt}>
      {previousIndex !== null && (
        <img
          className="random-event-photo-layer random-event-photo-layer--leaving"
          src={shuffledPhotos[previousIndex]}
          alt=""
          aria-hidden="true"
        />
      )}
      <img
        className={`random-event-photo-layer${previousIndex !== null ? ' random-event-photo-layer--entering' : ''}`}
        src={shuffledPhotos[activeIndex]}
        alt=""
        aria-hidden="true"
      />
    </div>
  );
};

export default RandomEventPhoto;
