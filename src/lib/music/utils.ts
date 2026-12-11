export const format = (seconds: number) => {
    if(isNaN(seconds)) return '0:00';
    let seconds_str:string = "";
    
    const minutes = Math.floor(seconds / 60);
    seconds = Math.floor(seconds % 60);
    if (seconds < 10) seconds_str = `0${seconds}`;
    if(seconds_str!=""){
        return `${minutes}:${seconds_str}`;
    }
    return `${minutes}:${seconds}`;
}