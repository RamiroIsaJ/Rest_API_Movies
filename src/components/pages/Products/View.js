import React from 'react';
import ViewActors from '../../ViewActors';

const View = ({actors}) => {
  actors.forEach((actor, i) => {
    actor.id = i + 1;
  });
return (
    <div className="d-flex flex-column">
          {actors.length > 0 ? (
            actors.map((actor, i) => (
            i%2 === 0 ?    
              <div key={actor.id}>
                <ViewActors
                    lightBg={true}
                    lightText={false}
                    lightTextDesc={false}
                    topLine={actor.actorYear}
                    headline={actor.actorName}
                    description={actor.actorSinop}
                    buttonLabel={'Learn more'}
                    src={actor.actorImg}
                    alt={actor.actorName}
                    homepage={actor.actorHome}
                    imgStart={''}
                />
              </div>
              :
              <div key={actor.id}>
                <ViewActors
                    lightBg={false}
                    lightText={true}
                    lightTextDesc={true}
                    topLine={actor.actorYear}
                    headline={actor.actorName}
                    description={actor.actorSinop}
                    buttonLabel={'Learn more'}
                    src={actor.actorImg}
                    alt={actor.actorName}
                    homepage={actor.actorHome}
                    imgStart={''}
                />
              </div>
            ))
          ) : (
            <div>
              <ul colSpan={7}>No Actors</ul>
            </div>
          )}

    </div>
);
}

export default View;