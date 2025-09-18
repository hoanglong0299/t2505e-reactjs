function Demo(props){
   // const name = props.name;
  //  const tel = props.tel;
  const s= props.data;
    return(
        <div>
            <h1> Hello, it's been a long time coming {s.name}. Số điện thoại: {s.tel}</h1>
            <h2>Email: {s.email}</h2>
            <h3>Address: {s.address}</h3>
        </div>
    )
}
export default Demo;