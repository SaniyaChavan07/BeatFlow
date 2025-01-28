import mongoose from "mongoose";
import { Song } from "../models/song.model.js";
import { config } from "dotenv";

config();

const songs = [
	{
		title: "Christmas Tree",
		artist: "Kim Taehyung",
		imageUrl: "/cover-images/1.jpg",
		audioUrl: "/songs/1.mp3",
		duration: 46, 
	},
	{
		title: "stay",
		artist: "Justin Bieber",
		imageUrl: "/cover-images/2.jpg",
		audioUrl: "/songs/2.mp3",
		duration: 41, 
	},
	{
		title: "3D",
		artist: "Jeon Jungkook",
		imageUrl: "/cover-images/3.jpg",
		audioUrl: "/songs/3.mp3",
		duration: 24, 
	},
	{
		title: "Night Changes",
		artist: "One Direction",
		imageUrl: "/cover-images/4.jpg",
		audioUrl: "/songs/4.mp3",
		duration: 24, 
	},
	{
		title: "Blue",
		artist: "Yung kai",
		imageUrl: "/cover-images/5.jpg",
		audioUrl: "/songs/5.mp3",
		duration: 36, 
	},
	{
		title: "Like I Do",
		artist: "J. Tajor",
		imageUrl: "/cover-images/6.jpg",
		audioUrl: "/songs/6.mp3",
		duration: 40, 
	},
	{
		title: "Where We",
		artist: "Ji Hyun Ryu",
		imageUrl: "/cover-images/7.jpg",
		audioUrl: "/songs/7.mp3",
		duration: 39, 
	},
	{
		title: "Let Me Down Slowly",
		artist: "Alec Benjamin",
		imageUrl: "/cover-images/8.jpg",
		audioUrl: "/songs/8.mp3",
		duration: 28, 
	},
	{
		title: "Naina da Kya Kasoor",
		artist: "Amit Trivedi",
		imageUrl: "/cover-images/9.jpg",
		audioUrl: "/songs/9.mp3",
		duration: 28, 
	},
	{
		title: "Rover",
		artist: "Kai",
		imageUrl: "/cover-images/10.jpg",
		audioUrl: "/songs/10.mp3",
		duration: 30, 
	},
	{
		title: "Tum Se Hi",
		artist: "Pritam",
		imageUrl: "/cover-images/11.jpg",
		audioUrl: "/songs/11.mp3",
		duration: 29, 
	},
	{
		title: "Money",
		artist: "Lisa",
		imageUrl: "/cover-images/12.jpg",
		audioUrl: "/songs/12.mp3",
		duration: 17, 
	},
	{
		title: "Left And Right",
		artist: "Jeon Jungkook",
		imageUrl: "/cover-images/13.jpg",
		audioUrl: "/songs/13.mp3",
		duration: 39, 
	},
	{
		title: "Attention",
		artist: "Charlie Puth",
		imageUrl: "/cover-images/14.jpg",
		audioUrl: "/songs/14.mp3",
		duration: 27, 
	},
	{
		title: "Baby",
		artist: "Justin Bieber",
		imageUrl: "/cover-images/15.jpg",
		audioUrl: "/songs/15.mp3",
		duration: 36, 
	},
	{
		title: "Still With You",
		artist: "Jungkook",
		imageUrl: "/cover-images/16.jpg",
		audioUrl: "/songs/16.mp3",
		duration: 39, 
	},
	{
		title: "Blow Away",
		artist: "Baechigi",
		imageUrl: "/cover-images/17.jpg",
		audioUrl: "/songs/17.mp3",
		duration: 39, 
	},
	{
		title: "Shinunoga E-Wa",
		artist: "Fuji Kaze",
		imageUrl: "/cover-images/18.jpg",
		audioUrl: "/songs/18.mp3",
		duration: 29, 
	},
];

const seedSongs = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);

		// Clear existing songs
		await Song.deleteMany({});

		// Insert new songs
		await Song.insertMany(songs);

		console.log("Songs seeded successfully!");
	} catch (error) {
		console.error("Error seeding songs:", error);
	} finally {
		mongoose.connection.close();
	}
};

seedSongs();