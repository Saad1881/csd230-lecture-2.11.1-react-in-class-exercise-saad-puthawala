package csd230.seeder;

import csd230.entities.*;
import csd230.repositories.BookRepository;
import csd230.repositories.MagazineRepository;
import csd230.repositories.VideoGameRepository;
import net.datafaker.Faker;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.concurrent.TimeUnit;

@Component
public class DataSeeder implements CommandLineRunner {

    private final BookRepository        bookRepository;
    private final MagazineRepository    magazineRepository;
    private final VideoGameRepository   videoGameRepository;
    private final Faker faker;

    // Niche field options
    private static final List<String> GENRES    = List.of("RPG", "FPS", "Strategy", "Platformer", "Sports", "Puzzle", "Horror", "Adventure");
    private static final List<String> PLATFORMS = List.of("PC", "PS5", "Xbox Series X", "Nintendo Switch", "PS4", "Xbox One");

    public DataSeeder(BookRepository bookRepository,
                      MagazineRepository magazineRepository,
                      VideoGameRepository videoGameRepository) {
        this.bookRepository      = bookRepository;
        this.magazineRepository  = magazineRepository;
        this.videoGameRepository = videoGameRepository;
        this.faker               = new Faker();
    }

    @Override
    public void run(String... args) throws Exception {
        if (bookRepository.count() == 0) {
            seedBooks();
            seedMagazines();
        }
        if (videoGameRepository.count() == 0) {
            seedVideoGames();
        }
    }

    private void seedBooks() {
        System.out.println("Seeding Books...");
        for (int i = 0; i < 10; i++) {
            BookEntity book = new BookEntity(
                    faker.book().title(),
                    faker.number().randomDouble(2, 10, 100),
                    faker.number().numberBetween(1, 50),
                    faker.book().author()
            );
            bookRepository.save(book);
        }
    }

    private void seedMagazines() {
        System.out.println("Seeding Magazines...");
        for (int i = 0; i < 5; i++) {
            LocalDateTime issueDate = faker.date().past(365, TimeUnit.DAYS)
                    .toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();

            MagazineEntity mag = new MagazineEntity(
                    faker.book().publisher() + " Weekly",
                    faker.number().randomDouble(2, 5, 20),
                    faker.number().numberBetween(10, 100),
                    faker.number().numberBetween(100, 500),
                    issueDate
            );
            magazineRepository.save(mag);
        }
    }

    private void seedVideoGames() {
        System.out.println("Seeding Video Games...");
        for (int i = 0; i < 8; i++) {
            String genre    = GENRES.get(faker.number().numberBetween(0, GENRES.size()));
            String platform = PLATFORMS.get(faker.number().numberBetween(0, PLATFORMS.size()));

            VideoGameEntity game = new VideoGameEntity(
                    faker.esports().game(),                         // Title
                    faker.number().randomDouble(2, 20, 80),         // Price
                    faker.number().numberBetween(1, 30),            // Copies
                    genre,                                          // Genre
                    platform,                                       // Platform
                    faker.number().numberBetween(2015, 2025)        // Release Year
            );
            videoGameRepository.save(game);
        }
    }
}