export default function HeaderTxt( {title,txtsize,status}: {title: string,txtsize : string,status:boolean} ){

      return(
    <>
        <h1 style={{ fontSize: `${txtsize}px` }} className={status ? "green-txt" : "red-txt"}>{title}</h1>
    </>
  );
}