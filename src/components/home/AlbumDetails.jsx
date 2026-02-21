import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { AlbumContextAPI } from '../../context/AlbumContext'
import { FaMusic } from "react-icons/fa6";

const AlbumDetails = () => {
    let data=useLocation() 
    let {state:{album}}=data
  
    // console.log(data);
    // console.log(album);
    let {albums,
        isLoading,
        songs,  
        isPlaying,
        setSongs,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex}=useContext(AlbumContextAPI)

        let handleClick=(index)=>{
            setSongs(album.songs)
            setCurrentSongIndex(index)
            if(currentSongIndex===index){
                setIsPlaying(!isPlaying)
            }else{
                setIsPlaying(true)
            }
        }
    

    const formatduration=(durationInSeconds)=>{
        let minutes=Math.floor((durationInSeconds/60))
        let seconds=Math.floor((durationInSeconds%60))
        return `${minutes}:${seconds.toString().padStart(2,'0')}`
    }
    
  return (
    <section className='p-6 bg-slate-950'>
        <article className='flex gap-8'>
            <aside className='shrink-0 '>
                <img src={album.albumPoster} alt='' className='h-[290px] rounded-md w-[300px]'/>
            </aside>
            <aside>
                <h2 className='text-3xl font-semibold'>{album.albumTitle}</h2>
                <ul className='mt-4 flex flex-col text-lg gap-3'>
                    <li className='flex'>
                        <span className='w-[140px]'>Title</span>
                        <span>{album.albumTitle}</span>
                    </li>
                    <li className='flex'>
                        <span className='w-[140px]'>Number of tracks</span>
                        <span>{album.songs.length}</span>
                    </li>
                    <li className='flex'>
                        <span className='w-[140px]'>Release Date</span>
                        <span>{album.albumReleaseDate}</span>
                    </li>
                    <li className='flex'>
                        <span className='w-[140px]'>Languages</span>
                        <span>{album.albumLanguages}</span>
                    </li>
                    <li className='flex'>
                        <span className='w-[140px] shrink-0'>Description</span>
                        <span>{album.albumDescription}</span>
                    </li>
                </ul>
            </aside>
        </article>
        
        
        <main className={`p-2 mt-4 bg-slate-800 rounded-lg  ${currentSongIndex !==null && "mb-[120px]"}`}>
             <h3 className='px-4 text-xl font-semibold text-center uppercase '><FaMusic className='text-xl text-center'/>Songs List</h3>
             <table className='w-full mt-4 text-left rounded-lg overflow-hidden'>
                <thead className='bg-slate-600 uppercase w-full'>
                    <tr>
                        <th className='px-4 py-2'></th>
                        <th className='px-4 py-2'>Track</th>
                        <th  className='px-4 py-2'>Song name</th>
                        <th  className='px-4 py-2'>Singers</th>
                        <th  className='px-4 py-2'>Director</th>
                        <th className='px-4 py-2'>Mood</th>
                        <th  className='px-4 py-2'>Duration</th>
                    </tr>
                </thead>
                <tbody className='w-full'>
                    {album.songs.map((song,index)=>{
                        // console.log(song);
                        return <tr className='border-y-2 border-slate-900 hover:border-slate-400 cursor-pointer'onClick={()=>handleClick(index)}>
                            <td className='py-2 text-center'>{index+1}</td>
                            <td className='py-2 text-center'>
                                <img src={song.songThumbnailURL} alt='' className='h-16 w-[70%] rounded-lg'/>
                            </td>
                            <td className='py-2 px-4'>{song.songName}</td>
                            <td className='py-2 px-4'>{song.songSingers}</td>
                            <td className='py-2 px-4'>{song.songDirector}</td>
                            <td className='py-2 px-4'>{song.songMood}</td>
                            <td className='py-2 px-4'>{formatduration(song.songDuration)}</td>

                        </tr>
                        
                    })}

                </tbody>
             </table>

        </main>
    </section>
  )
}

export default AlbumDetails
