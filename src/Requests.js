import React, { useRef, useState} from "react";
import './App.css';
function Requests() {

  const baseURL = "http://localhost:5000";
   
  const get_act_id = useRef(null);
  const get_mov_id = useRef(null);

  const post_act_name = useRef(null);
  const post_act_sinop = useRef(null);
  const post_act_img = useRef(null);
  const post_act_home = useRef(null);
  const post_act_year = useRef(null);

  const post_mov_name = useRef(null);
  const post_mov_sinop = useRef(null);
  const post_mov_img = useRef(null);
  const post_mov_home = useRef(null);
  const post_mov_year = useRef(null);

  const put_act_id = useRef(null);
  const put_act_name = useRef(null);
  const put_act_sinop = useRef(null);
  const put_act_img = useRef(null);
  const put_act_home = useRef(null);
  const put_act_year = useRef(null);
  
  const put_mov_id = useRef(null);
  const put_mov_name = useRef(null);
  const put_mov_sinop = useRef(null);
  const put_mov_img = useRef(null);
  const put_mov_home = useRef(null);
  const put_mov_year = useRef(null);

  const delete_act_id = useRef(null);
  const delete_mov_id = useRef(null);

  const [getResult, setGetResult] = useState(null);
  const [postResultA, setPostResultA] = useState(null);
  const [postResultM, setPostResultM] = useState(null);
  const [putResultA, setPutResultA] = useState(null);
  const [putResultM, setPutResultM] = useState(null);
  const [deleteResult, setDeleteResult] = useState(null);
  
  const fortmatResponse = (res) => {
    return JSON.stringify(res, null, 2);
  }

  async function getAllAct() {
    try {
      const res = await fetch(`${baseURL}/actors`);

      if (!res.ok) {
        const message = `An error has occured: ${res.status} - ${res.statusText}`;
        throw new Error(message);
      }

      const data = await res.json();

      const result = {
        status: res.status + "-" + res.statusText,
        headers: {
          "Content-Type": res.headers.get("Content-Type"),
          "Content-Length": res.headers.get("Content-Length"),
        },
        length: res.headers.get("Content-Length"),
        data: data,
      };

      setGetResult(fortmatResponse(result));
    } catch (err) {
      setGetResult(err.message);
    }
  }

  async function getAllMov() {
    try {
      const res = await fetch(`${baseURL}/movies`);

      if (!res.ok) {
        const message = `An error has occured: ${res.status} - ${res.statusText}`;
        throw new Error(message);
      }

      const data = await res.json();

      const result = {
        status: res.status + "-" + res.statusText,
        headers: {
          "Content-Type": res.headers.get("Content-Type"),
          "Content-Length": res.headers.get("Content-Length"),
        },
        length: res.headers.get("Content-Length"),
        data: data,
      };

      setGetResult(fortmatResponse(result));
    } catch (err) {
      setGetResult(err.message);
    }
  }


  async function getActById() {
    const id = get_act_id.current.value;

    if (id) {
      try {
        const res = await fetch(`${baseURL}/actors/${id}`);

        if (!res.ok) {
          const message = `An error has occured: ${res.status} - ${res.statusText}`;
          throw new Error(message);
        }

        const data = await res.json();

        const result = {
          data: data,
          status: res.status,
          statusText: res.statusText,
          headers: {
            "Content-Type": res.headers.get("Content-Type"),
            "Content-Length": res.headers.get("Content-Length"),
          },
        };

        setGetResult(fortmatResponse(result));
      } catch (err) {
        setGetResult(err.message);
      }
    }
  }

  async function getMovById() {
    const id = get_mov_id.current.value;

    if (id) {
      try {
        const res = await fetch(`${baseURL}/movies/${id}`);

        if (!res.ok) {
          const message = `An error has occured: ${res.status} - ${res.statusText}`;
          throw new Error(message);
        }

        const data = await res.json();

        const result = {
          data: data,
          status: res.status,
          statusText: res.statusText,
          headers: {
            "Content-Type": res.headers.get("Content-Type"),
            "Content-Length": res.headers.get("Content-Length"),
          },
        };

        setGetResult(fortmatResponse(result));
      } catch (err) {
        setGetResult(err.message);
      }
    }
  }


  async function postActor() {
    const newActor = {
      actorName: post_act_name.current.value,
      actorYear: post_act_year.current.value,
      actorSinop: post_act_sinop.current.value,
      actorImg: post_act_img.current.value,
      actorHome: post_act_home.current.value,
    };


    try {
      const res = await fetch(`${baseURL}/actors`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": "token-value",
        },
        body: JSON.stringify(newActor),
      });

      if (!res.ok) {
        const message = `An error has occured: ${res.status} - ${res.statusText}`;
        throw new Error(message);
      }

      const data = await res.json();

      const result = {
        status: res.status + "-" + res.statusText,
        headers: {
          "Content-Type": res.headers.get("Content-Type"),
          "Content-Length": res.headers.get("Content-Length"),
        },
        data: data,
      };
      setPostResultA(fortmatResponse(result));
    } catch (err) {
      setPostResultA(err.message);
    }
  }

    async function postMovie() {
    const newMovie = {
      movieName: post_mov_name.current.value,
      movieYear: post_mov_year.current.value,
      movieSinop: post_mov_sinop.current.value,
      movieImg: post_mov_img.current.value,
      movieHome: post_mov_home.current.value,
    };

    try {
      const res = await fetch(`${baseURL}/movies`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": "token-value",
        },
        body: JSON.stringify(newMovie),
      });

      if (!res.ok) {
        const message = `An error has occured: ${res.status} - ${res.statusText}`;
        throw new Error(message);
      }

      const data = await res.json();

      const result = {
        status: res.status + "-" + res.statusText,
        headers: {
          "Content-Type": res.headers.get("Content-Type"),
          "Content-Length": res.headers.get("Content-Length"),
        },
        data: data,
      };
      setPostResultM(fortmatResponse(result));
    } catch (err) {
      setPostResultM(err.message);
    }
  }
  async function putMovie() {
    const id = put_mov_id.current.value;

    if (id) {
      const putMov = {
        movieName: put_mov_name.current.value,
        movieYear: put_mov_year.current.value,
        movieSinop: put_mov_sinop.current.value,
        movieImg: put_mov_img.current.value,
        movieHome: put_mov_home.current.value,
      };

      try {
        const res = await fetch(`${baseURL}/movies/${id}`, {
          method: "put",
          headers: {
            "Content-Type": "application/json",
            "x-access-token": "token-value",
          },
          body: JSON.stringify(putMov),
        });

        if (!res.ok) {
          const message = `An error has occured: ${res.status} - ${res.statusText}`;
          throw new Error(message);
        }

        const data = await res.json();

        const result = {
          status: res.status + "-" + res.statusText,
          headers: { "Content-Type": res.headers.get("Content-Type") },
          data: data,
        };

        setPutResultM(fortmatResponse(result));
      } catch (err) {
        setPutResultM(err.message);
      }
    }
  }

    async function putActor() {
    const id = put_act_id.current.value;

    if (id) {
      const putAct = {
        actorName: put_act_name.current.value,
        actorYear: put_act_year.current.value,
        actorSinop: put_act_sinop.current.value,
        actorImg: put_act_img.current.value,
        actorHome: put_act_home.current.value,
      };

      try {
        const res = await fetch(`${baseURL}/actors/${id}`, {
          method: "put",
          headers: {
            "Content-Type": "application/json",
            "x-access-token": "token-value",
          },
          body: JSON.stringify(putAct),
        });

        if (!res.ok) {
          const message = `An error has occured: ${res.status} - ${res.statusText}`;
          throw new Error(message);
        }

        const data = await res.json();

        const result = {
          status: res.status + "-" + res.statusText,
          headers: { "Content-Type": res.headers.get("Content-Type") },
          data: data,
        };

        setPutResultM(fortmatResponse(result));
      } catch (err) {
        setPutResultM(err.message);
      }
    }
  }

  async function deleteAllMovies() {
    try {
      const res = await fetch(`${baseURL}/movies`, 
      { method: "delete" });

      const data = await res.json();

      const result = {
        status: res.status + "-" + res.statusText,
        headers: { "Content-Type": res.headers.get("Content-Type") },
        data: data,
      };

      setDeleteResult(fortmatResponse(result));
    } catch (err) {
      setDeleteResult(err.message);
    }
  }

  async function deleteAllActors() {
    try {
      const res = await fetch(`${baseURL}/actors`, 
      { method: "delete" });

      const data = await res.json();

      const result = {
        status: res.status + "-" + res.statusText,
        headers: { "Content-Type": res.headers.get("Content-Type") },
        data: data,
      };


      setDeleteResult(fortmatResponse(result));
    } catch (err) {
      setDeleteResult(err.message);
    }
  }

  async function deleteMovieById() {
    const id = delete_mov_id.current.value;

    if (id){
      try {
        const res = await fetch(`${baseURL}/movies/${id}`, 
        { method: "delete" });

        const data = await res.json();

        const result = {
          status: res.status + "-" + res.statusText,
          headers: { "Content-Type": res.headers.get("Content-Type") },
          data: data,
        };

        setDeleteResult(fortmatResponse(result));
      } catch (err) {
        setDeleteResult(err.message);
      }
    }
  }


  async function deleteActorById() {
    const id = delete_act_id.current.value;

    if (id){
      try {
        const res = await fetch(`${baseURL}/actors/${id}`, 
        { method: "delete" });

        const data = await res.json();

        const result = {
          status: res.status + "-" + res.statusText,
          headers: { "Content-Type": res.headers.get("Content-Type") },
          data: data,
        };

        setDeleteResult(fortmatResponse(result));
      } catch (err) {
        setDeleteResult(err.message);
      }
    }
  }
  const clearGetOutput = () => {
    setGetResult(null);
  }

  const clearPostOutputA = () => {
    setPostResultA(null);
  }
  const clearPostOutputM = () => {
    setPostResultM(null);
  }

  const clearPutOutputA = () => {
    setPutResultA(null);
  }

  const clearPutOutputM = () => {
    setPutResultM(null);
  }

  const clearDeleteOutput = () => {
    setDeleteResult(null);
  }

  return (
    <div id="app" className="container my-3">
      <h3>React Fetch Requests</h3>

      <div className="card mt-3">
        <div className="card-header">React Fetch GET </div>
        <div className="card-body">
          <div className="input-group input-group-sm">
            <button className="btn btn-sm btn-primary" onClick={getAllAct}>Get Actors</button>

            <input type="text" ref={get_act_id} className="form-control ml-2" placeholder="Id" />
            <div className="input-group-append">
              <button className="btn btn-sm btn-primary" onClick={getActById}>Get by Id</button>
            </div>
            <div className="input-group-append">
            
            </div>
            <button className="btn btn-sm btn-primary" onClick={getAllMov}>Get Movies</button>

            <input type="text" ref={get_mov_id} className="form-control ml-2" placeholder="Id" />
            <div className="input-group-append">
              <button className="btn btn-sm btn-primary" onClick={getMovById}>Get by Id</button>
            </div>


            <button className="btn btn-sm btn-warning ml-2" onClick={clearGetOutput}>Clear</button>
          </div>   
          
          { getResult && <div className="alert alert-secondary mt-2" role="alert"><pre>{getResult}</pre></div> }
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">React Fetch POST - Actors</div>
        <div className="card-body">
          <div className="form-group">
            <input type="text" className="form-control" ref={post_act_name} placeholder="Name" />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" ref={post_act_sinop} placeholder="Synopsis" />
          </div>
          <div className="form-group">
            <input type="number" className="form-control" ref={post_act_year} placeholder="Year" />
          </div>
            <div className="form-group">
            <input type="url" className="form-control" ref={post_act_img} placeholder="Image" />
          </div>
          <div className="form-group">
            <input type="url" className="form-control" ref={post_act_home} placeholder="Web home" />
          </div>
          <button className="btn btn-sm btn-primary" onClick={postActor}>Post Actor</button>
          <button className="btn btn-sm btn-warning ml-2" onClick={clearPostOutputA}>Clear</button>

          { postResultA && <div className="alert alert-secondary mt-2" role="alert"><pre>{postResultA}</pre></div> }
        </div>
      </div>


      <div className="card mt-3">
        <div className="card-header">React Fetch POST - Movies</div>
        <div className="card-body">
          <div className="form-group">
            <input type="text" className="form-control" ref={post_mov_name} placeholder="Name" />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" ref={post_mov_sinop} placeholder="Synopsis" />
          </div>
          <div className="form-group">
            <input type="number" className="form-control" ref={post_mov_year} placeholder="Year" />
          </div>
            <div className="form-group">
            <input type="url" className="form-control" ref={post_mov_img} placeholder="Image" />
          </div>
          <div className="form-group">
            <input type="url" className="form-control" ref={post_mov_home} placeholder="Web home" />
          </div>
          <button className="btn btn-sm btn-primary" onClick={postMovie}>Post Movie</button>
          <button className="btn btn-sm btn-warning ml-2" onClick={clearPostOutputM}>Clear</button>

          { postResultM && <div className="alert alert-secondary mt-2" role="alert"><pre>{postResultM}</pre></div> }
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">React Fetch PUT - Actors</div>
        <div className="card-body">
          <div className="form-group">
            <input type="text" className="form-control" ref={put_act_id} placeholder="Id" />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" ref={put_act_name} placeholder="Name" />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" ref={put_act_sinop} placeholder="Synopsis" />
          </div>
          <div className="form-group">
            <input type="number" className="form-control" ref={put_act_year} placeholder="Year" />
          </div>
            <div className="form-group">
            <input type="url" className="form-control" ref={put_act_img} placeholder="Image" />
          </div>
          <div className="form-group">
            <input type="url" className="form-control" ref={put_act_home} placeholder="Web home" />
          </div>
          <button className="btn btn-sm btn-primary" onClick={putActor}>Update Actor</button>
          <button className="btn btn-sm btn-warning ml-2" onClick={clearPutOutputA}>Clear</button>

          { putResultA && <div className="alert alert-secondary mt-2" role="alert"><pre>{putResultA}</pre></div> }
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">React Fetch PUT - Movies</div>
        <div className="card-body">
                    <div className="form-group">
            <input type="text" className="form-control" ref={put_mov_id} placeholder="Id" />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" ref={put_mov_name} placeholder="Name" />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" ref={put_mov_sinop} placeholder="Synopsis" />
          </div>
          <div className="form-group">
            <input type="number" className="form-control" ref={put_mov_year} placeholder="Year" />
          </div>
            <div className="form-group">
            <input type="url" className="form-control" ref={put_mov_img} placeholder="Image" />
          </div>
          <div className="form-group">
            <input type="url" className="form-control" ref={put_mov_home} placeholder="Web home" />
          </div>
          <button className="btn btn-sm btn-primary" onClick={putMovie}>Update Movie</button>
          <button className="btn btn-sm btn-warning ml-2" onClick={clearPutOutputM}>Clear</button>

          { putResultM && <div className="alert alert-secondary mt-2" role="alert"><pre>{putResultM}</pre></div> }
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">React Fetch DELETE </div>
        <div className="card-body">
          <div className="input-group input-group-sm">
            <button className="btn btn-sm btn-danger" onClick={deleteAllActors}>Delete All Actors</button>

            <input type="text" ref={delete_act_id} className="form-control ml-2" placeholder="Id" />
            <div className="input-group-append">
              <button className="btn btn-sm btn-danger" onClick={deleteActorById}>Delete by Id</button>
            </div>
        
            <button className="btn btn-sm btn-danger" onClick={deleteAllMovies}>Delete All Movies</button>

            <input type="text" ref={delete_mov_id} className="form-control ml-2" placeholder="Id" />
            <div className="input-group-append">
              <button className="btn btn-sm btn-danger" onClick={deleteMovieById}>Delete by Id</button>
            </div>
            <button className="btn btn-sm btn-warning ml-2" onClick={clearDeleteOutput}>Clear</button>
          </div>    
          
          { deleteResult && <div className="alert alert-secondary mt-2" role="alert"><pre>{deleteResult}</pre></div> }      
        </div>
      </div>
 
    </div>
  );
}

export default Requests;