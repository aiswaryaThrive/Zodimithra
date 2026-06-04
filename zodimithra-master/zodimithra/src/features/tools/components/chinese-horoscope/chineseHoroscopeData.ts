import ratImg from '@/assets/tools/horoscope/rat.png';
import oxImg from '@/assets/tools/horoscope/ox.png';
import tigerImg from '@/assets/tools/horoscope/tiger.png';
import rabbitImg from '@/assets/tools/horoscope/rabbit.png';
import dragonImg from '@/assets/tools/horoscope/dragon.png';
import snakeImg from '@/assets/tools/horoscope/snake.png';
import horseImg from '@/assets/tools/horoscope/horse.png';
import goatImg from '@/assets/tools/horoscope/goat.png';
import monkeyImg from '@/assets/tools/horoscope/monkey.png';
import roasterImg from '@/assets/tools/horoscope/roaster.png';
import dogImg from '@/assets/tools/horoscope/dog.png';
import pigImg from '@/assets/tools/horoscope/pig.png';

export interface ChineseZodiac {
    id: number;
    sign: string;
    image: string;
    personality: string;
    luckyNumbers: string;
    luckyFlower: string;
}

export const zodiacData: ChineseZodiac[] = [
    { id: 0, sign: 'Monkey', image: monkeyImg, personality: 'Sharp, smart, curiosity.', luckyNumbers: '4, 9', luckyFlower: 'Chrysanthemum' },
    { id: 1, sign: 'Rooster', image: roasterImg, personality: 'Observant, hardworking, courageous.', luckyNumbers: '5, 7, 8', luckyFlower: 'Gladiola' },
    { id: 2, sign: 'Dog', image: dogImg, personality: 'Lovely, honest, prudent.', luckyNumbers: '3, 4, 9', luckyFlower: 'Rose' },
    { id: 3, sign: 'Pig', image: pigImg, personality: 'Compassionate, generous, diligent.', luckyNumbers: '2, 5, 8', luckyFlower: 'Hydrangea' },
    { id: 4, sign: 'Rat', image: ratImg, personality: 'Quick-witted, resourceful, versatile.', luckyNumbers: '2, 3', luckyFlower: 'Lily' },
    { id: 5, sign: 'Ox', image: oxImg, personality: 'Observant, Hardworking, courageous', luckyNumbers: '3, 6, 8', luckyFlower: 'Gladiora, Cockscomb' },
    { id: 6, sign: 'Tiger', image: tigerImg, personality: 'Brave, confident, competitive.', luckyNumbers: '1, 3, 4', luckyFlower: 'Yellow Lily' },
    { id: 7, sign: 'Rabbit', image: rabbitImg, personality: 'Quiet, elegant, kind, responsible.', luckyNumbers: '3, 4, 6', luckyFlower: 'Jasmine' },
    { id: 8, sign: 'Dragon', image: dragonImg, personality: 'Confident, intelligent, enthusiastic.', luckyNumbers: '1, 6, 7', luckyFlower: 'Bleeding Heart' },
    { id: 9, sign: 'Snake', image: snakeImg, personality: 'Enigmatic, intelligent, wise.', luckyNumbers: '2, 8, 9', luckyFlower: 'Orchid' },
    { id: 10, sign: 'Horse', image: horseImg, personality: 'Animated, active, energetic.', luckyNumbers: '2, 3, 7', luckyFlower: 'Calla lily' },
    { id: 11, sign: 'Goat', image: goatImg, personality: 'Calm, gentle, sympathetic.', luckyNumbers: '2, 7', luckyFlower: 'Carnation' }
];
const baseYear = 2004; // Monkey year

export const getZodiacByYear = (year: number): ChineseZodiac | null => {
    if (!year) return null;

    const index = (year - baseYear) % 12;
    return zodiacData[index < 0 ? index + 12 : index];
};