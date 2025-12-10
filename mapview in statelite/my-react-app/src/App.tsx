import { useEffect } from 'react'
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import './App.css'

function App() {
  useEffect(() => {
    // Create first map
    const map1 = new Map({
      basemap: "satellite"
    });
    const view1 = new MapView({
      map: map1,
      container: "viewDiv1",
    });

    // Create second map
    //comment
    const map2 = new Map({
      basemap: "topo-3d"
    });
    const view2 = new MapView({
      map: map2,
      container: "viewDiv2",
    });
    const map3 = new Map({
      basemap: "customBasemap"
    });
    const view3 = new MapView({
      map: map3,
      container: "viewDiv3",
    });
    const map4 = new Map({
      basemap: "hybrid"
    });
    const view4 = new MapView({
      map: map4,
      container: "viewDiv4",
    });
  },[]);   
    return (
    <>
    <div className="container">
      <div className='row title'><h3>ArcGIS Maps </h3></div>
      <div className='row maps-container'>
        <div id='viewDiv1' className='map-column'></div>
        <div id='viewDiv2' className='map-column'></div>
        <div id='viewDiv3' className='map-column'></div>
        <div id='viewDiv4' className='map-column'></div>

      </div>
    </div>
    </>
  )
}

export default App
