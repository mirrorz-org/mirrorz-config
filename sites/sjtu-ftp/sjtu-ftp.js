module.exports = async function () {
    const response = await fetch("https://ftp.sjtu.edu.cn/mirrorz/ftp.json");
    return response.json();
}
