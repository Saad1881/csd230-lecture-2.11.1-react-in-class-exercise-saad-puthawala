package csd230.controllers;

import csd230.entities.VideoGameEntity;
import csd230.repositories.VideoGameRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/videogames")
@CrossOrigin(origins = "http://localhost:5173")
public class VideoGameController {

    private final VideoGameRepository videoGameRepository;

    public VideoGameController(VideoGameRepository videoGameRepository) {
        this.videoGameRepository = videoGameRepository;
    }

    // GET all video games
    @GetMapping
    public List<VideoGameEntity> getAllVideoGames() {
        return videoGameRepository.findAll();
    }

    // GET single video game
    @GetMapping("/{id}")
    public ResponseEntity<VideoGameEntity> getVideoGameById(@PathVariable Long id) {
        return videoGameRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create video game
    @PostMapping
    public VideoGameEntity createVideoGame(@RequestBody VideoGameEntity game) {
        return videoGameRepository.save(game);
    }

    // PUT update video game
    @PutMapping("/{id}")
    public ResponseEntity<VideoGameEntity> updateVideoGame(
            @PathVariable Long id,
            @RequestBody VideoGameEntity gameDetails) {

        return videoGameRepository.findById(id).map(game -> {
            game.setTitle(gameDetails.getTitle());
            game.setPrice(gameDetails.getPrice());
            game.setCopies(gameDetails.getCopies());
            game.setGenre(gameDetails.getGenre());
            game.setPlatform(gameDetails.getPlatform());
            game.setReleaseYear(gameDetails.getReleaseYear());
            return ResponseEntity.ok(videoGameRepository.save(game));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE video game
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVideoGame(@PathVariable Long id) {
        if (videoGameRepository.existsById(id)) {
            videoGameRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}