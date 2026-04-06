export function getReadingTime(text){
    const words = text.split(" ").length;
    return Math.ceil(words / 200); // palábras por minuto
}