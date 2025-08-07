import mongoose from "mongoose";
import { Song } from "../models/song.model.js";
import { Album } from "../models/album.model.js";
import { config } from "dotenv";

config();

const seedDatabase = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);

		// Clear existing data
		await Album.deleteMany({});
		await Song.deleteMany({});

		// First, create all songs
		const createdSongs = await Song.insertMany([
			{
				title: "Christmas Tree",
				artist: "Kim Taehyung",
				imageUrl: "/cover-images/1.jpg",
				audioUrl: "/songs/1.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.30, 
			},
			{
				title: "Where We",
				artist: "Ji Hyun Ryu",
				imageUrl: "/cover-images/7.jpg",
				audioUrl: "/songs/7.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.21, 
			},
			{
				title: "Night Changes",
				artist: "One Direction",
				imageUrl: "/cover-images/4.jpg",
				audioUrl: "/songs/4.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.47, 
			},
			{
				title: "Tum Se Hi",
				artist: "Pritam",
				imageUrl: "/cover-images/11.jpg",
				audioUrl: "/songs/15.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 5.21, 
			},
			{
				title: "Blue",
				artist: "Yung Kai",
				imageUrl: "/cover-images/5.jpg",
				audioUrl: "/songs/13.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.34, 
			},
			{
				title: "Naina Da Kya Kasoor",
				artist: "Amit Trivedi",
				imageUrl: "/cover-images/9.jpg",
				audioUrl: "/songs/4.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 24, 
			},
			{
				title: "Attention",
				artist: "Charlie Puth",
				imageUrl: "/cover-images/14.jpg",
				audioUrl: "/songs/9.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 28, 
			},
			{
				title: "Money",
				artist: "Lisa",
				imageUrl: "/cover-images/12.jpg",
				audioUrl: "/songs/16.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 39, 
			},
			{
				title: "Like I Do",
				artist: "J. Tajor",
				imageUrl: "/cover-images/6.jpg",
				audioUrl: "/songs/10.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 2.29, // 0:30
			},
			{
				title: "Shinunoga E-Wa",
				artist: "Fuji Kaze",
				imageUrl: "/cover-images/18.jpg",
				audioUrl: "/songs/19.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.06, // 0:46
			},
			{
				title: "Let Me Down Slowly",
				artist: "Alec benjamin",
				imageUrl: "/cover-images/8.jpg",
				audioUrl: "/songs/14.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 2.49, 
			},
			{
				title: "Blow Away",
				artist: "Beichigi",
				imageUrl: "/cover-images/17.jpg",
				audioUrl: "/songs/3.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.11, 
			},
			{
				title: "Still With You",
				artist: "Jeon Jungkook",
				imageUrl: "/cover-images/16.jpg",
				audioUrl: "/songs/17.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 4.00, // 0:39
			},
			{
				title: "Baby",
				artist: "Justin Bieber",
				imageUrl: "/cover-images/15.jpg",
				audioUrl: "/songs/12.mp3",
				plays: Math.floor(Math.random() * 5000),
				duration: 3.34, // 0:17
			},
		]);

		// Create albums with references to song IDs
		const albums = [
			{
				title: "This is V",
				artist: "Kim Taehyung",
				imageUrl: "/albums/1.jpg",
				releaseYear: 2020,
				songs: createdSongs.slice(0, 4).map((song) => song._id),
			},
			{
				title: "Winter Ahead",
				artist: "Various Artists",
				imageUrl: "/albums/2.jpg",
				releaseYear: 2022,
				songs: createdSongs.slice(4, 8).map((song) => song._id),
			},
			{
				title: "One Direction",
				artist: "Zayn",
				imageUrl: "/albums/3.jpg",
				releaseYear: 2024,
				songs: createdSongs.slice(8, 11).map((song) => song._id),
			},
			{
				title: "Eastern Dreams",
				artist: "Various Artists",
				imageUrl: "/albums/4.jpg",
				releaseYear: 2020,
				songs: createdSongs.slice(11, 14).map((song) => song._id),
			},
		];

		// Insert all albums
		const createdAlbums = await Album.insertMany(albums);

		// Update songs with their album references
		for (let i = 0; i < createdAlbums.length; i++) {
			const album = createdAlbums[i];
			const albumSongs = albums[i].songs;

			await Song.updateMany({ _id: { $in: albumSongs } }, { albumId: album._id });
		}

		console.log("Database seeded successfully!");
	} catch (error) {
		console.error("Error seeding database:", error);
	} finally {
		mongoose.connection.close();
	}
};

seedDatabase();