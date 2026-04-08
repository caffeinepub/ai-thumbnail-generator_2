import Common "../types/common";
import Types "../types/thumbnail";
import ThumbnailLib "../lib/thumbnail";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";

mixin (
  thumbnails : List.List<Types.ThumbnailRecord>,
) {

  var nextId : Nat = 0;

  /// Generate a thumbnail image using the Pollinations.ai API.
  /// The URL itself is the image — no HTTP request or polling needed.
  public shared func generateThumbnail(req : Types.ThumbnailRequest) : async Types.GenerateResult {
    if (req.title.size() == 0) {
      return #err(#invalidInput("Title cannot be empty"));
    };

    let prompt = ThumbnailLib.buildPrompt(req.title, req.category, req.style);
    let encodedPrompt = encodePrompt(prompt);
    let imageUrl = "https://image.pollinations.ai/prompt/" # encodedPrompt # "?width=1280&height=720&nologo=true&model=flux";

    let id = nextId;
    nextId += 1;

    let record : Types.ThumbnailRecord = {
      id;
      title = req.title;
      category = req.category;
      style = req.style;
      imageUrl;
      createdAt = Time.now();
    };

    thumbnails.add(record);
    #ok(record);
  };

  /// Retrieve a previously generated thumbnail by its ID
  public query func getThumbnail(id : Common.ThumbnailId) : async Types.GetResult {
    switch (ThumbnailLib.getById(thumbnails, id)) {
      case (?record) #ok(record);
      case null #notFound;
    };
  };

  /// List all generated thumbnails
  public query func listThumbnails() : async [Types.ThumbnailRecord] {
    ThumbnailLib.listAll(thumbnails);
  };

  // ---------------------------------------------------------------------------
  // Private URL encoding helper
  // ---------------------------------------------------------------------------

  /// Percent-encode a prompt string for safe inclusion in a URL path segment.
  /// Encodes all characters that are not unreserved (A-Z, a-z, 0-9, -, _, ., ~).
  private func encodePrompt(text : Text) : Text {
    var result = "";
    for (c in text.chars()) {
      let encoded = switch (c) {
        case (' ') "%20";
        case ('!') "%21";
        case ('\"') "%22";
        case ('#') "%23";
        case ('$') "%24";
        case ('%') "%25";
        case ('&') "%26";
        case ('\'') "%27";
        case ('(') "%28";
        case (')') "%29";
        case ('*') "%2A";
        case ('+') "%2B";
        case (',') "%2C";
        case ('/') "%2F";
        case (':') "%3A";
        case (';') "%3B";
        case ('=') "%3D";
        case ('?') "%3F";
        case ('@') "%40";
        case ('[') "%5B";
        case (']') "%5D";
        case _ Text.fromChar(c);
      };
      result := result # encoded;
    };
    result;
  };
};
