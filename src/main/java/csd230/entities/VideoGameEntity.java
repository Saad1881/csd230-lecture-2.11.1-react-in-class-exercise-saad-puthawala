package csd230.entities;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("VIDEOGAME")
public class VideoGameEntity extends ProductEntity {

    private String title;

    @Column(name = "pub_price")
    private double price;

    private int copies;

    private String genre;

    private String platform;   // e.g. "PC", "PS5", "Xbox", "Switch"

    private int releaseYear;

    // ── Constructors ────────────────────────────────────────────────────────────
    public VideoGameEntity() {}

    public VideoGameEntity(String title, double price, int copies,
                           String genre, String platform, int releaseYear) {
        this.title       = title;
        this.price       = price;
        this.copies      = copies;
        this.genre       = genre;
        this.platform    = platform;
        this.releaseYear = releaseYear;
    }

    // ── SaleableItem ────────────────────────────────────────────────────────────
    @Override
    public void sellItem() {
        if (copies > 0) {
            copies--;
            System.out.println("Sold '" + title + "'. Remaining copies: " + copies);
        } else {
            System.out.println("Cannot sell '" + title + "'. Out of stock.");
        }
    }

    @Override
    public double getPrice() { return price; }

    // ── Getters & Setters ────────────────────────────────────────────────────────
    public String getTitle()             { return title; }
    public void   setTitle(String t)     { this.title = t; }

    public void   setPrice(double p)     { this.price = p; }

    public int    getCopies()            { return copies; }
    public void   setCopies(int c)       { this.copies = c; }

    public String getGenre()             { return genre; }
    public void   setGenre(String g)     { this.genre = g; }

    public String getPlatform()          { return platform; }
    public void   setPlatform(String p)  { this.platform = p; }

    public int    getReleaseYear()             { return releaseYear; }
    public void   setReleaseYear(int y)        { this.releaseYear = y; }

    @Override
    public String toString() {
        return "VideoGame{title='" + title + "', genre='" + genre +
                "', platform='" + platform + "', releaseYear=" + releaseYear +
                ", price=" + price + ", copies=" + copies + "}";
    }
}