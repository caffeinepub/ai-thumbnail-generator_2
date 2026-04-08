import Common "../types/common";
import Types "../types/thumbnail";
import List "mo:core/List";

module {
  /// Build the AI image generation prompt from user inputs
  public func buildPrompt(title : Text, _category : Common.Category, style : Common.Style) : Text {
    let styleText = switch (style) {
      case (#bold) "Bold";
      case (#clickbait) "Clickbait";
      case (#dark) "Dark";
      case (#viral) "Viral";
    };
    "YouTube thumbnail, bold text, high CTR, shocked face, vibrant colors, " # title # ", " # styleText # " style, cinematic lighting";
  };

  /// Look up a thumbnail record by ID
  public func getById(thumbnails : List.List<Types.ThumbnailRecord>, id : Common.ThumbnailId) : ?Types.ThumbnailRecord {
    thumbnails.find(func(r) { r.id == id });
  };

  /// List all stored thumbnail records
  public func listAll(thumbnails : List.List<Types.ThumbnailRecord>) : [Types.ThumbnailRecord] {
    thumbnails.toArray();
  };
};
